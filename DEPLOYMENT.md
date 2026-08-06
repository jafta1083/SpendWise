# SpendWise - Deployment Guide

## Prerequisites
- Docker Desktop installed and running
- At least 8GB RAM available
- 20GB free disk space

## Deployment Steps

### 1. Environment Setup

Create a `.env` file in the root directory:

```env
# API URL
VITE_API_URL=http://localhost:8080

# Shared secrets
JWT_SECRET=your_jwt_secret_key_change_this_in_production

# Optional service endpoints for local dev
FINANCIAL_SERVICE_URL=http://localhost:8083
ANALYTICS_SERVICE_URL=http://localhost:5001
USER_SERVICE_URL=http://localhost:8081
```

### 2. Build and Deploy

#### Using Docker Compose (Recommended)

```bash
# Build all services
docker-compose build

# Start all services
docker-compose up -d

# Check service status
docker-compose ps

# View logs
docker-compose logs -f

# Stop all services
docker-compose down
```

> Note: The current implementation uses H2 in-memory storage for Java services. This repo is configured for local demo use rather than a production-ready PostgreSQL or MongoDB deployment.

#### Individual Service Deployment

**Java Services:**
```bash
cd backend-java/service-discovery
mvn clean package
java -jar target/*.jar
```

**Python Services:**
```bash
cd backend-python/analytics-service
pip install -r requirements.txt
python app.py
```

**Frontend:**
```bash
cd frontend
npm install
npm run build
npm run preview
```

### 3. Verify Deployment

Check that all services are running:

```bash
# Service Discovery
curl http://localhost:8761

# API Gateway
curl http://localhost:8080/actuator/health

# Analytics Service
curl http://localhost:5001/health

# Frontend
curl http://localhost:3000
```

### 4. Initial Data Setup

```bash
# Create initial user
curl -X POST http://localhost:8080/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "Password123!",
    "firstName": "Test",
    "lastName": "User",
    "monthlyIncome": 50000,
    "discoveryMember": true
  }'
```

### 5. Monitoring

Access service dashboards:

- **Eureka Dashboard**: http://localhost:8761
- **API Gateway**: http://localhost:8080
- **Frontend**: http://localhost:3000

### 6. Production Deployment

For production environments:

1. **Update application.yml** files with production database connections
2. **Enable HTTPS** with proper SSL certificates
3. **Configure environment variables** securely
4. **Set up monitoring** (Prometheus, Grafana)
5. **Enable logging** (ELK Stack)
6. **Implement backup strategy**

### Troubleshooting

**Service not starting:**
```bash
# Check logs
docker-compose logs [service-name]

# Restart specific service
docker-compose restart [service-name]
```

**Port conflicts:**
```bash
# Check what's using a port
netstat -ano | findstr :8080

# Change ports in docker-compose.yml if needed
```

**Database connection issues:**
```bash
# Reset database
docker-compose down -v
docker-compose up -d
```

## Scaling

To scale services:

```bash
# Scale specific service
docker-compose up -d --scale user-service=3

# Scale Python services
docker-compose up -d --scale analytics-service=2
```

## Backup and Restore

```bash
# Backup database
docker exec spendwise_db pg_dump -U admin spendwise > backup.sql

# Restore database
docker exec -i spendwise_db psql -U admin spendwise < backup.sql
```

## Security Checklist

- [ ] Change default passwords
- [ ] Enable HTTPS
- [ ] Configure CORS properly
- [ ] Implement rate limiting
- [ ] Set up API authentication
- [ ] Regular security updates
- [ ] Enable audit logging
- [ ] Implement data encryption

## Performance Optimization

1. **Enable caching** (Redis)
2. **Database indexing**
3. **CDN for frontend assets**
4. **Load balancing** for high traffic
5. **Connection pooling** for databases
6. **Async processing** for heavy tasks

## Windows Deployment

For deploying on Windows, use the `start.bat` file included in the root directory. This batch file will automate the setup of environment variables and the starting of Docker containers. To use it:

1. Ensure Docker Desktop is running.
2. Double-click on `start.bat`.
3. Follow any on-screen instructions.

Note: The `start.bat` file is intended for development use. For production deployments, follow the Linux-based deployment steps.
