# Stage 1: Build the Spring Boot JAR
FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn clean package -DskipTests

# Stage 2: Pure Debian Bookworm (real chromium, firefox-esr, and OpenJDK 17)
FROM debian:bookworm-slim

ENV DEBIAN_FRONTEND=noninteractive \
    DISPLAY=:99

RUN apt-get update && apt-get install -y --no-install-recommends \
    openjdk-17-jre-headless \
    chromium \
    firefox-esr \
    xvfb \
    libnss3 \
    libxss1 \
    libasound2 \
    ca-certificates \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app
COPY --from=build /app/target/browser-controller-1.0.0.jar app.jar

# Start virtual display, then run Spring Boot with capped heap for Render's 512 MB tier
CMD sh -c "Xvfb :99 -screen 0 1280x720x24 & java -Xmx256m -XX:+UseSerialGC -jar app.jar"