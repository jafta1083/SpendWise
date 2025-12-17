# SpendWise - Quick Start Commands

## 🚀 Starting the Application

### Windows
```bash
start.bat
```

### Linux/Mac
```bash
chmod +x start.sh
./start.sh
```

### Manual Start
```bash
docker-compose up -d
```

## 📊 Monitoring

### View all logs
```bash
docker-compose logs -f
```

### View specific service logs
```bash
docker-compose logs -f user-service
docker-compose logs -f analytics-service
docker-compose logs -f frontend
```

### Check service status
```bash
docker-compose ps
```

## 🛑 Stopping Services

### Stop all services
```bash
docker-compose down
```

### Stop and remove volumes
```bash
docker-compose down -v
```

### Restart a specific service
```bash
docker-compose restart user-service
```

## 🔧 Development Commands

### Rebuild specific service
```bash
docker-compose build user-service
docker-compose up -d user-service
```

### Rebuild all services
```bash
docker-compose build --no-cache
docker-compose up -d
```

### Access service shell
```bash
docker-compose exec user-service /bin/sh
docker-compose exec analytics-service /bin/bash
```

## 🧪 Testing Commands

### Run Java tests
```bash
cd backend-java/user-service
mvn test
```

### Run Python tests
```bash
cd backend-python/analytics-service
pytest tests/ --cov=services
```

### Run frontend tests
```bash
cd frontend
npm test
```

## 📦 Building for Production

### Build all images
```bash
docker-compose -f docker-compose.yml -f docker-compose.prod.yml build
```

### Push to registry
```bash
docker-compose push
```

## 🔍 Debugging

### Check service health
```bash
curl http://localhost:8080/actuator/health
curl http://localhost:5001/health
```

### Check network
```bash
docker network inspect spendwise_spendwise-network
```

### View resource usage
```bash
docker stats
```

## 📝 Useful URLs

| Service | URL |
|---------|-----|
| Frontend | http://localhost:3000 |
| API Gateway | http://localhost:8080 |
| Service Discovery | http://localhost:8761 |
| User Service | http://localhost:8081 |
| Spending Service | http://localhost:8082 |
| Rewards Service | http://localhost:8083 |
| Analytics Service | http://localhost:5001 |
| Recommendation Engine | http://localhost:5002 |
| Health Tracking | http://localhost:5003 |
| Investment Service | http://localhost:5004 |

## 🐛 Troubleshooting

### Port already in use
```bash
# Windows
netstat -ano | findstr :8080
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:8080 | xargs kill -9
```

### Service not starting
```bash
# View logs
docker-compose logs service-name

# Restart service
docker-compose restart service-name

# Remove and recreate
docker-compose rm -f service-name
docker-compose up -d service-name
```

### Clean everything
```bash
# Stop all containers
docker-compose down

# Remove all volumes
docker-compose down -v

# Remove all images
docker-compose down --rmi all

# Start fresh
docker-compose up -d --build
```

## 💾 Database Commands

### Access H2 Console
```
URL: http://localhost:8081/h2-console
JDBC URL: jdbc:h2:mem:userdb
Username: sa
Password: (leave empty)
```

## 🔐 Environment Setup

### Create .env file
```bash
cat > .env << EOF
POSTGRES_DB=spendwise
POSTGRES_USER=admin
POSTGRES_PASSWORD=your_password
JWT_SECRET=your_secret_key
EOF
```

## 📚 Additional Resources

- [Full Documentation](README.md)
- [Deployment Guide](DEPLOYMENT.md)
- [Project Summary](PROJECT_SUMMARY.md)
- [CI/CD Pipeline](.github/workflows/ci-cd.yml)
