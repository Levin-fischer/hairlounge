FROM eclipse-temurin:24-jdk-alpine AS builder
WORKDIR /app

COPY gradlew .
COPY gradle/ gradle/
COPY build.gradle settings.gradle ./
RUN chmod +x gradlew && ./gradlew dependencies --no-daemon -q

COPY src/ src/
RUN ./gradlew bootJar --no-daemon -x test -q

FROM eclipse-temurin:24-jdk-alpine
WORKDIR /app

RUN addgroup -S hairlounge && adduser -S hairlounge -G hairlounge
USER hairlounge

COPY --from=builder --chown=hairlounge:hairlounge /app/build/libs/hairlounge-0.0.1-SNAPSHOT.jar app.jar

EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
