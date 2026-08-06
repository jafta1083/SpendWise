# SpendWise

SpendWise is a financial wellness demo application built with Java/Spring Boot, Python/Flask, and React/Vite. It includes API gateway, service discovery, backend microservices, and a frontend dashboard.

## Quick start

- See `QUICKSTART.md` for local development and Docker commands.
- See `DEPLOYMENT.md` for deployment and environment setup.

## Repository structure

- `backend-java/` – Java Spring Boot microservices with Eureka service discovery and H2 in-memory persistence
- `backend-python/` – Flask services for analytics, recommendations, health tracking, and investments
- `frontend/` – React application built with Vite
- `frontend-static/` – static HTML landing/demo pages
- `docker-compose.yml` – local service composition for development
- `.github/workflows/ci-cd.yml` – CI pipeline for build and test

## Notes

This repository is currently configured for local development and demo use. Some production architecture descriptions in docs are aspirational and should be aligned with implemented services before a real deployment.
