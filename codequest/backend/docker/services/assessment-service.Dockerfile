# syntax=docker/dockerfile:1
# Contexte de build : racine du dépôt (codequest/).
# Prérequis : le projet Maven assessment-service/ à la racine, produisant
# target/assessment-service.jar (adapter si <finalName> diffère dans pom.xml).

# ---- build ----
FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /app
COPY assessment-service/pom.xml .
RUN --mount=type=cache,target=/root/.m2 mvn -B -q dependency:go-offline
COPY assessment-service/src ./src
RUN --mount=type=cache,target=/root/.m2 mvn -B -q clean package -DskipTests

# ---- run ----
FROM eclipse-temurin:17-jdk
WORKDIR /app
COPY --from=build /app/target/assessment-service.jar app.jar
EXPOSE 8083
ENTRYPOINT ["java", "-jar", "app.jar"]
