FROM maven:3.9-eclipse-temurin-21-alpine AS build
WORKDIR /build
COPY pom.xml .
COPY api-gateway/pom.xml api-gateway/pom.xml
COPY rewards-service/pom.xml rewards-service/pom.xml
COPY service-discovery/pom.xml service-discovery/pom.xml
COPY spending-service/pom.xml spending-service/pom.xml
COPY user-service/pom.xml user-service/pom.xml
COPY service-discovery/src service-discovery/src
RUN mvn --batch-mode -pl service-discovery -am package -DskipTests

FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=build /build/service-discovery/target/service-discovery-1.0.0.jar app.jar
EXPOSE 8761
ENTRYPOINT ["java", "-jar", "app.jar"]
