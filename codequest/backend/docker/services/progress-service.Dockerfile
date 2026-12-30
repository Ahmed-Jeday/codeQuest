# syntax=docker/dockerfile:1
# Contexte de build : racine du dépôt (codequest/).
# Prérequis : le projet Maven progress-service/ à la racine, produisant
# target/progress-service.jar (adapter si <finalName> diffère dans pom.xml).

# ---- build ----
FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /app
COPY progress-service/pom.xml .
RUN mvn -B -q dependency:go-offline
COPY progress-service/src ./src
RUN mvn -B -q clean package -DskipTests

# ---- run ----
FROM eclipse-temurin:17-jre
WORKDIR /app
COPY --from=build /app/target/progress-service.jar app.jar
EXPOSE 8084
ENTRYPOINT ["java", "-jar", "app.jar"]
