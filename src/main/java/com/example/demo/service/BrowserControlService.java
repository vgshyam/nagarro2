package com.example.demo.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.server.ResponseStatusException;

import java.io.IOException;
import java.net.URI;
import java.nio.file.*;
import java.util.*;

@Service
public class BrowserControlService {

    private static final int CHROME_DEBUG_PORT = 9222;
    private static final String OS = System.getProperty("os.name").toLowerCase();
    private final RestClient restClient = RestClient.create();
    private final ObjectMapper objectMapper = new ObjectMapper();

    public String startBrowser(String browser, String rawUrl) {
        String b = normalizeBrowser(browser);
        String url = validateUrl(rawUrl);
        Path profileDir = getProfileDir(b);

        try {
            Files.createDirectories(profileDir);
            List<String> cmd = buildStartCommand(b, url, profileDir);
            new ProcessBuilder(cmd)
                    .redirectOutput(ProcessBuilder.Redirect.DISCARD)
                    .redirectError(ProcessBuilder.Redirect.DISCARD)
                    .start();
            return "Launched " + b + " with URL: " + url;
        } catch (IOException e) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR,
                    "Failed to launch " + b + ": " + e.getMessage());
        }
    }

    public String stopBrowser(String browser) {
        String b = normalizeBrowser(browser);
        List<String> cmd;

        if (isWindows()) {
            String exe = b.equals("chrome") ? "chrome.exe" : "firefox.exe";
            cmd = List.of("taskkill", "/F", "/IM", exe);
        } else if (isMac()) {
            String app = b.equals("chrome") ? "Google Chrome" : "Firefox";
            cmd = List.of("pkill", "-f", app);
        } else {
            String proc = b.equals("chrome") ? "chrome" : "firefox";
            cmd = List.of("pkill", "-f", proc);
        }

        try {
            Process p = new ProcessBuilder(cmd).start();
            int exitCode = p.waitFor();
            if (exitCode == 0) {
                return "Stopped " + b;
            }
            return b + " was not running (exit code " + exitCode + ")";
        } catch (IOException | InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR,
                    "Failed to stop " + b + ": " + e.getMessage());
        }
    }

    public String cleanupBrowser(String browser) {
        String b = normalizeBrowser(browser);
        Path profileDir = getProfileDir(b);

        if (!Files.exists(profileDir)) {
            return "No session data found for " + b;
        }

        try (var stream = Files.walk(profileDir)) {
            stream.sorted(Comparator.reverseOrder())
                    .forEach(path -> {
                        try {
                            Files.deleteIfExists(path);
                        } catch (IOException e) {
                            throw new RuntimeException(e);
                        }
                    });
            return "Cleaned up history, cache, cookies, and session data for " + b;
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR,
                    "Failed to clean up " + b + " (make sure it is stopped first): " + e.getMessage());
        }
    }

    public String getActiveUrl(String browser) {
        String b = normalizeBrowser(browser);

        if (b.equals("chrome")) {
            return getChromeActiveUrl();
        }
        return getFirefoxActiveUrl();
    }

    private String getChromeActiveUrl() {
        try {
            String json = restClient.get()
                    .uri("http://127.0.0.1:" + CHROME_DEBUG_PORT + "/json")
                    .retrieve()
                    .body(String.class);

            JsonNode tabs = objectMapper.readTree(json);
            if (tabs.isArray()) {
                for (JsonNode tab : tabs) {
                    if ("page".equals(tab.path("type").asText())) {
                        return tab.path("url").asText();
                    }
                }
            }
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "No active Chrome page tab found");
        } catch (ResponseStatusException e) {
            throw e;
        } catch (Exception e) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE,
                    "Could not read active URL from Chrome debug port " + CHROME_DEBUG_PORT + ": " + e.getMessage());
        }
    }

    private String getFirefoxActiveUrl() {
        if (isMac()) {
            // macOS fallback using osascript (no Selenium/WebDriver)
            try {
                Process p = new ProcessBuilder("osascript", "-e",
                        "tell application \"System Events\" to tell process \"firefox\" to get value of attribute \"AXURL\" of text field 1 of toolbar 1 of window 1")
                        .start();
                String output = new String(p.getInputStream().readAllBytes()).trim();
                p.waitFor();
                if (!output.isEmpty()) {
                    return output;
                }
            } catch (Exception ignored) {
            }
        }
        throw new ResponseStatusException(HttpStatus.NOT_IMPLEMENTED,
                "Firefox active URL lookup requires OS accessibility/window API or Marionette enabled.");
    }

    private List<String> buildStartCommand(String browser, String url, Path profileDir) {
        if (browser.equals("chrome")) {
            String binary = isMac()
                    ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
                    : isWindows()
                    ? "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"
                    : "google-chrome";

            return List.of(
                    binary,
                    "--remote-debugging-port=" + CHROME_DEBUG_PORT,
                    "--user-data-dir=" + profileDir.toAbsolutePath(),
                    "--no-first-run",
                    "--no-default-browser-check",
                    url
            );
        } else {
            String binary = isMac()
                    ? "/Applications/Firefox.app/Contents/MacOS/firefox"
                    : isWindows()
                    ? "C:\\Program Files\\Mozilla Firefox\\firefox.exe"
                    : "firefox";

            return List.of(
                    binary,
                    "-profile",
                    profileDir.toAbsolutePath().toString(),
                    url
            );
        }
    }

    private Path getProfileDir(String browser) {
        return Paths.get(System.getProperty("java.io.tmpdir"), "browser-control-" + browser);
    }

    private String normalizeBrowser(String browser) {
        if (browser == null) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "browser parameter is required");
        }
        String b = browser.trim().toLowerCase();
        if (!b.equals("chrome") && !b.equals("firefox")) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Unsupported browser: " + browser + ". Use 'chrome' or 'firefox'.");
        }
        return b;
    }

    private String validateUrl(String rawUrl) {
        try {
            URI uri = URI.create(rawUrl.trim());
            String scheme = uri.getScheme();
            if (scheme == null || (!scheme.equalsIgnoreCase("http") && !scheme.equalsIgnoreCase("https"))) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "URL must start with http:// or https://");
            }
            return uri.toString();
        } catch (IllegalArgumentException e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid URL: " + rawUrl);
        }
    }

    private boolean isWindows() { return OS.contains("win"); }
    private boolean isMac() { return OS.contains("mac"); }
}