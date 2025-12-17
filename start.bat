@echo off
echo 🚀 Starting SpendWise Platform...
echo.

REM Check if Docker is running
docker info >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker is not running. Please start Docker Desktop first.
    exit /b 1
)

echo ✅ Docker is running
echo.

REM Build and start services
echo 📦 Building Docker images...
docker-compose build

echo.
echo 🎯 Starting all services...
docker-compose up -d

echo.
echo ⏳ Waiting for services to be ready...
timeout /t 30 /nobreak >nul

REM Check service status
echo.
echo 🔍 Checking service status...

curl -s http://localhost:8761 >nul 2>&1
if %errorlevel% equ 0 (echo ✅ Service Discovery is running) else (echo ⏳ Service Discovery is starting...)

curl -s http://localhost:8080/actuator/health >nul 2>&1
if %errorlevel% equ 0 (echo ✅ API Gateway is running) else (echo ⏳ API Gateway is starting...)

curl -s http://localhost:5001/health >nul 2>&1
if %errorlevel% equ 0 (echo ✅ Analytics Service is running) else (echo ⏳ Analytics Service is starting...)

curl -s http://localhost:5002/health >nul 2>&1
if %errorlevel% equ 0 (echo ✅ Recommendation Engine is running) else (echo ⏳ Recommendation Engine is starting...)

curl -s http://localhost:5003/health >nul 2>&1
if %errorlevel% equ 0 (echo ✅ Health Tracking is running) else (echo ⏳ Health Tracking is starting...)

curl -s http://localhost:5004/health >nul 2>&1
if %errorlevel% equ 0 (echo ✅ Investment Service is running) else (echo ⏳ Investment Service is starting...)

curl -s http://localhost:3000 >nul 2>&1
if %errorlevel% equ 0 (echo ✅ Frontend is running) else (echo ⏳ Frontend is starting...)

echo.
echo 🎉 SpendWise is starting up!
echo.
echo 📱 Access the application:
echo    Frontend:          http://localhost:3000
echo    API Gateway:       http://localhost:8080
echo    Service Discovery: http://localhost:8761
echo.
echo 📊 View logs:
echo    docker-compose logs -f
echo.
echo 🛑 Stop services:
echo    docker-compose down
echo.

pause
