#!/bin/bash

echo "🚀 Starting SpendWise Platform..."
echo ""

# Check if Docker is running
if ! docker info > /dev/null 2>&1; then
    echo "❌ Docker is not running. Please start Docker Desktop first."
    exit 1
fi

echo "✅ Docker is running"
echo ""

# Build and start services
echo "📦 Building Docker images..."
docker-compose build

echo ""
echo "🎯 Starting all services..."
docker-compose up -d

echo ""
echo "⏳ Waiting for services to be ready..."
sleep 30

# Check service health
echo ""
echo "🔍 Checking service status..."

services=(
    "http://localhost:8761|Service Discovery"
    "http://localhost:8080/actuator/health|API Gateway"
    "http://localhost:5001/health|Analytics Service"
    "http://localhost:5002/health|Recommendation Engine"
    "http://localhost:5003/health|Health Tracking"
    "http://localhost:5004/health|Investment Service"
    "http://localhost:3000|Frontend"
)

for service in "${services[@]}"; do
    IFS='|' read -r url name <<< "$service"
    if curl -s "$url" > /dev/null 2>&1; then
        echo "✅ $name is running"
    else
        echo "⏳ $name is still starting..."
    fi
done

echo ""
echo "🎉 SpendWise is starting up!"
echo ""
echo "📱 Access the application:"
echo "   Frontend:          http://localhost:3000"
echo "   API Gateway:       http://localhost:8080"
echo "   Service Discovery: http://localhost:8761"
echo ""
echo "📊 View logs:"
echo "   docker-compose logs -f"
echo ""
echo "🛑 Stop services:"
echo "   docker-compose down"
echo ""
