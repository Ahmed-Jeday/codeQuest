# syntax=docker/dockerfile:1
# Contexte de build : racine du dépôt (codequest/).
# Prérequis : le projet Maven certificate-service/ à la racine, produisant
# target/certificate-service.jar (adapter si <finalName> diffère dans pom.xml).
# Service SOAP (JAX-WS Metro) : --add-opens évite les erreurs d'accès JAXB.

# ---- build ----
FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /app
COPY certificate-service/pom.xml .
RUN mvn -B -q dependency:go-offline
COPY certificate-service/src ./src
RUN mvn -B -q clean package -DskipTests

# ---- run ----
FROM eclipse-temurin:17-jre
WORKDIR /app
COPY --from=build /app/target/certificate-service.jar app.jar
EXPOSE 8085
ENTRYPOINT ["java", "--add-opens", "java.base/java.lang=ALL-UNNAMED", "-jar", "app.jar"]
