package com.example.demo.controller;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import net.jpountz.lz4.LZ4Factory;
import net.jpountz.lz4.LZ4SafeDecompressor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.io.File;
import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.ByteBuffer;
import java.nio.ByteOrder;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.nio.file.attribute.BasicFileAttributes;
import java.time.Duration;
import java.util.*;
import java.util.stream.Collectors;

@RestController
public class BrowserController {

    private static final String OS = System.getProperty("os.name").toLowerCase(Locale.ROOT);
    private static final int CHROME_DEBUG_PORT = 9222;

    private static final Path PROFILES_DIR = Paths.get("browser_profiles").toAbsolutePath();
    private static final Path CHROME_PROFILE = PROFILES_DIR.resolve("chrome");
    private static final Path FIREFOX_PROFILE = PROFILES_DIR.resolve("firefox");

    private final ObjectMapper objectMapper = new ObjectMapper();
    private final HttpClient httpClient = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(2))
            .build();

    @GetMapping("/start")
    public ResponseEntity<Map> startBrowser(
            @RequestParam String browser,
            @RequestParam String url) {

        String b = normalizeBrowser(browser);
        if (b == null) {
            return badRequest("Invalid browser. Use 'chrome' or 'firefox'.");
        }

        String binary = findBrowserBinary(b);
        if (binary == null) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", b + " executable not found on this OS: " + OS));
        }

        try {
            boolean alreadyRunning = !findBrowserProcesses(b).isEmpty();

            // If Chrome is already running, open the URL in a new tab in the SAME instance via CDP
            if (b.equals("chrome") && alreadyRunning) {
                if (openChromeTabInExistingInstance(url)) {
                    return ResponseEntity.ok(Map.of(
                            "status", "opened_in_existing_instance",
                            "browser", b,
                            "url", url
                    ));
                }
            }

            List<String> command = new ArrayList<>();
            command.add(binary);

            if (b.equals("chrome")) {
                Files.createDirectories(CHROME_PROFILE);
                command.add("--user-data-dir=" + CHROME_PROFILE);
                command.add("--remote-debugging-port=" + CHROME_DEBUG_PORT);
                command.add("--no-first-run");
                command.add("--no-default-browser-check");
                if (isLinux()) {
                    command.add("--headless=new");
                    command.add("--no-sandbox");
                    command.add("--disable-dev-shm-usage");
                    command.add("--disable-gpu");
                    command.add("--disable-software-rasterizer");
                }
                command.add(url);
            } else {
                Files.createDirectories(FIREFOX_PROFILE);
                command.add("-profile");
                command.add(FIREFOX_PROFILE.toString());
                command.add("-new-tab"); // Opens in the existing Firefox instance if running
                command.add(url);
            }

            ProcessBuilder pb = new ProcessBuilder(command);
            pb.redirectOutput(ProcessBuilder.Redirect.DISCARD);
            pb.redirectError(ProcessBuilder.Redirect.INHERIT);
            pb.start();

            return ResponseEntity.ok(Map.of(
                    "status", alreadyRunning ? "opened_in_existing_instance" : "started",
                    "browser", b,
                    "url", url
            ));
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to start " + b + ": " + e.getMessage()));
        }
    }

    private boolean openChromeTabInExistingInstance(String url) {
        try {
            String encodedUrl = java.net.URLEncoder.encode(url, StandardCharsets.UTF_8);
            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create("http://127.0.0.1:" + CHROME_DEBUG_PORT + "/json/new?" + encodedUrl))
                    .timeout(Duration.ofSeconds(2))
                    .PUT(HttpRequest.BodyPublishers.noBody())
                    .build();
            HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
            return response.statusCode() == 200;
        } catch (Exception ignored) {
            return false;
        }
    }
    
    
    @GetMapping("/cleanup")
    public ResponseEntity<Map> cleanupBrowser(@RequestParam String browser) {
        String b = normalizeBrowser(browser);
        if (b == null) {
            return badRequest("Invalid browser. Use 'chrome' or 'firefox'.");
        }

        if (!findBrowserProcesses(b).isEmpty()) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(Map.of("error", b + " is still running. Call /stop?browser=" + b + " first."));
        }

        Path profileDir = b.equals("chrome") ? CHROME_PROFILE : FIREFOX_PROFILE;
        try {
            if (Files.exists(profileDir)) {
                deleteRecursively(profileDir);
            }
            Files.createDirectories(profileDir);
            return ResponseEntity.ok(Map.of(
                    "status", "cleaned",
                    "browser", b,
                    "profile_dir", profileDir.toString()
            ));
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Cleanup failed: " + e.getMessage()));
        }
    }

    @GetMapping("/geturl")
    public ResponseEntity<Map> getUrl(@RequestParam String browser) {
        String b = normalizeBrowser(browser);
        if (b == null) {
            return badRequest("Invalid browser. Use 'chrome' or 'firefox'.");
        }

        if (findBrowserProcesses(b).isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", b + " is not running."));
        }

        String activeUrl = b.equals("chrome") ? getChromeActiveUrl() : getFirefoxActiveUrl();
        if (activeUrl == null || activeUrl.isBlank()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body(Map.of("error", "Could not determine active tab URL for " + b
                            + ". (For Firefox, wait a few seconds for sessionstore to flush.)"));
        }

        return ResponseEntity.ok(Map.of(
                "browser", b,
                "url", activeUrl
        ));
    }

    private String getChromeActiveUrl() {
        try {
            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create("http://127.0.0.1:" + CHROME_DEBUG_PORT + "/json/list"))
                    .timeout(Duration.ofSeconds(2))
                    .GET()
                    .build();
            HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
            JsonNode tabs = objectMapper.readTree(response.body());
            if (tabs.isArray()) {
                for (JsonNode tab : tabs) {
                    if ("page".equals(tab.path("type").asText()) && tab.hasNonNull("url")) {
                        return tab.get("url").asText();
                    }
                }
            }
        } catch (Exception ignored) {
            return null;
        }
        return null;
    }

    private String getFirefoxActiveUrl() {
        Path recoveryFile = FIREFOX_PROFILE.resolve("sessionstore-backups").resolve("recovery.jsonlz4");
        if (!Files.exists(recoveryFile)) {
            return null;
        }
        try {
            byte[] fileBytes = Files.readAllBytes(recoveryFile);
            if (fileBytes.length < 12) return null;

            String magic = new String(fileBytes, 0, 8, StandardCharsets.US_ASCII);
            if (!"mozLz40\0".equals(magic)) return null;

            int decompressedLength = ByteBuffer.wrap(fileBytes, 8, 4)
                    .order(ByteOrder.LITTLE_ENDIAN)
                    .getInt();
            byte[] compressed = Arrays.copyOfRange(fileBytes, 12, fileBytes.length);

            LZ4SafeDecompressor decompressor = LZ4Factory.fastestInstance().safeDecompressor();
            byte[] decompressed = new byte[decompressedLength];
            decompressor.decompress(compressed, 0, compressed.length, decompressed, 0);

            JsonNode root = objectMapper.readTree(decompressed);
            JsonNode windows = root.path("windows");
            if (!windows.isArray() || windows.isEmpty()) return null;

            JsonNode win = windows.get(0);
            int selectedIdx = win.path("selected").asInt(1) - 1;
            JsonNode tabs = win.path("tabs");
            if (selectedIdx >= 0 && selectedIdx < tabs.size()) {
                JsonNode tab = tabs.get(selectedIdx);
                JsonNode entries = tab.path("entries");
                int entryIdx = tab.path("index").asInt(entries.size()) - 1;
                if (entryIdx >= 0 && entryIdx < entries.size()) {
                    return entries.get(entryIdx).path("url").asText(null);
                }
            }
        } catch (Exception ignored) {
            return null;
        }
        return null;
    }

    private List<ProcessHandle> findBrowserProcesses(String browser) {
        List<String> targets = browser.equals("chrome")
                ? List.of("chrome", "chromium")
                : List.of("firefox");

        return ProcessHandle.allProcesses()
                .filter(ph -> {
                    String cmd = ph.info().command().orElse("").toLowerCase(Locale.ROOT);
                    String cmdLine = ph.info().commandLine().orElse("").toLowerCase(Locale.ROOT);
                    return targets.stream().anyMatch(t -> cmd.contains(t) || cmdLine.contains(t));
                })
                .collect(Collectors.toList());
    }

    private String findBrowserBinary(String browser) {
        List<String> candidates = new ArrayList<>();
        if (browser.equals("chrome")) {
            if (isWindows()) {
                candidates.add("C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe");
                candidates.add("C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe");
            } else if (isMac()) {
                candidates.add("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome");
            } else {
                candidates.addAll(List.of("google-chrome", "chromium", "chromium-browser"));
            }
        } else {
            if (isWindows()) {
                candidates.add("C:\\Program Files\\Mozilla Firefox\\firefox.exe");
                candidates.add("C:\\Program Files (x86)\\Mozilla Firefox\\firefox.exe");
            } else if (isMac()) {
                candidates.add("/Applications/Firefox.app/Contents/MacOS/firefox");
            } else {
                candidates.addAll(List.of("firefox", "firefox-esr"));
            }
        }

        for (String c : candidates) {
            File f = new File(c);
            if (f.isAbsolute() && f.exists()) {
                return c;
            }
            String resolved = findInPath(c);
            if (resolved != null) {
                return resolved;
            }
        }
        return null;
    }

    private String findInPath(String executable) {
        String pathEnv = System.getenv("PATH");
        if (pathEnv == null) return null;
        for (String dir : pathEnv.split(File.pathSeparator)) {
            File file = new File(dir, executable);
            if (file.exists() && file.canExecute()) {
                return file.getAbsolutePath();
            }
        }
        return null;
    }

    private void deleteRecursively(Path dir) throws IOException {
        Files.walkFileTree(dir, new SimpleFileVisitor<>() {
            @Override
            public FileVisitResult visitFile(Path file, BasicFileAttributes attrs) throws IOException {
                Files.deleteIfExists(file);
                return FileVisitResult.CONTINUE;
            }

            @Override
            public FileVisitResult postVisitDirectory(Path d, IOException exc) throws IOException {
                Files.deleteIfExists(d);
                return FileVisitResult.CONTINUE;
            }
        });
    }

    private String normalizeBrowser(String browser) {
        if (browser == null) return null;
        String b = browser.trim().toLowerCase(Locale.ROOT);
        return (b.equals("chrome") || b.equals("firefox")) ? b : null;
    }

    private boolean isWindows() { return OS.contains("win"); }
    private boolean isMac() { return OS.contains("mac"); }
    private boolean isLinux() { return OS.contains("nix") || OS.contains("nux") || OS.contains("aix"); }

    private ResponseEntity<Map> badRequest(String msg) {
        return ResponseEntity.badRequest().body(Map.of("error", msg));
    }
}