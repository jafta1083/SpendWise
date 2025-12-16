# SpendWise - System Architecture

## Architecture Overview

SpendWise follows a microservices architecture pattern with clear separation of concerns, enabling independent scaling, deployment, and development of each service.

## System Components

### 1. Client Layer
- **React Web Application**: Single-page application providing the user interface
- **Future Mobile App**: React Native mobile application (roadmap)

### 2. API Gateway Layer
- **Spring Cloud Gateway**: Routes requests to appropriate microservices
- **Authentication & Authorization**: JWT-based security
- **Rate Limiting**: Prevents API abuse
- **Load Balancing**: Distributes traffic across service instances

### 3. Service Discovery
- **Eureka Server**: Service registry for dynamic service discovery
- **Health Checks**: Monitors service availability
- **Load Balancing**: Client-side load balancing via Ribbon

### 4. Business Logic Layer

#### Java Microservices (Spring Boot)

**User Service**
- Responsibilities:
  - User registration and authentication
  - Profile management (personal info, preferences)
  - Role-based access control
  - Session management
- Database: PostgreSQL
- Port: 8081

**Discovery Rewards Service**
- Responsibilities:
  - Vitality points tracking and history
  - Discovery program enrollment status
  - Rewards catalog management
  - Partner benefits tracking
  - Point redemption transactions
- Database: PostgreSQL
- Port: 8082
- External Integrations: Discovery API (mock/real)

**Financial Service**
- Responsibilities:
  - Transaction management
  - Account balance tracking
  - Budget creation and monitoring
  - Expense categorization
  - Investment portfolio management
  - Bill payment tracking
- Database: PostgreSQL
- Port: 8083

#### Python Microservices (Flask/FastAPI)

**Analytics Service**
- Responsibilities:
  - Spending pattern analysis
  - Cash flow analysis
  - Financial health scoring
  - Trend detection
  - Statistical reporting
- Database: MongoDB (for flexible analytics data)
- Port: 5001
- Technologies: Pandas, NumPy, Matplotlib

**Recommendation Engine**
- Responsibilities:
  - ML-based spending recommendations
  - Investment strategy suggestions
  - Activity recommendations
  - Discovery rewards optimization
  - Personalized insights
- Database: MongoDB
- Port: 5002
- Technologies: Scikit-learn, TensorFlow (optional), XGBoost
- ML Models:
  - Collaborative filtering
  - Content-based filtering
  - Hybrid recommendation system

**Wellness Service**
- Responsibilities:
  - Fitness activity aggregation
  - Health goal tracking
  - Wellness score calculation
  - Activity recommendations
  - Integration with wearables
- Database: MongoDB
- Port: 5003
- External Integrations: Fitbit API, Apple HealthKit, Garmin

### 5. Data Layer

**PostgreSQL Databases**
- User data (user-service-db)
- Discovery rewards data (discovery-service-db)
- Financial transactions (financial-service-db)
- Strong consistency and ACID compliance

**MongoDB Databases**
- Analytics data (analytics-db)
- Recommendation models and data (recommendation-db)
- Wellness activity data (wellness-db)
- Flexible schema for evolving data structures

**Redis Cache**
- Session storage
- Frequently accessed data caching
- Rate limiting counters
- Real-time leaderboards

### 6. Message Queue
**RabbitMQ/Kafka**
- Asynchronous communication between services
- Event-driven architecture
- Event types:
  - UserRegistered
  - TransactionCreated
  - PointsEarned
  - GoalAchieved
  - RecommendationGenerated

## Communication Patterns

### Synchronous Communication
- **REST APIs**: Primary communication method
- **HTTP/HTTPS**: Protocol
- **JSON**: Data format
- Used for: Direct client requests, immediate responses required

### Asynchronous Communication
- **Message Queue**: RabbitMQ/Kafka
- **Event-Driven**: Services publish and subscribe to events
- Used for: Analytics processing, recommendations, notifications

## Data Flow Examples

### 1. User Transaction Processing
```
1. User creates transaction via Frontend
2. Frontend → API Gateway → Financial Service
3. Financial Service saves transaction to PostgreSQL
4. Financial Service publishes TransactionCreated event
5. Analytics Service consumes event → Updates spending patterns
6. Recommendation Engine consumes event → Triggers recommendation update
7. Wellness Service checks if transaction relates to health activities
```

### 2. Discovery Points Earning
```
1. User completes fitness activity (tracked by wearable)
2. Wellness Service receives activity data
3. Wellness Service publishes ActivityCompleted event
4. Discovery Rewards Service calculates points earned
5. Discovery Rewards Service updates user points
6. Discovery Rewards Service publishes PointsEarned event
7. Frontend receives real-time notification
```

### 3. Personalized Recommendation Generation
```
1. Recommendation Engine runs scheduled job (daily)
2. Fetches user data from User Service
3. Fetches transaction history from Financial Service
4. Fetches activity history from Wellness Service
5. Fetches Discovery rewards data from Discovery Rewards Service
6. Runs ML models to generate recommendations
7. Stores recommendations in MongoDB
8. Publishes RecommendationGenerated event
9. User receives notification via Frontend
```

## Security Architecture

### Authentication & Authorization
- **JWT Tokens**: Stateless authentication
- **OAuth 2.0**: Third-party authentication (Google, Discovery)
- **Role-Based Access Control (RBAC)**: User, Admin, Partner roles

### API Security
- **HTTPS**: All communications encrypted
- **API Gateway**: Single entry point, enforces security policies
- **Rate Limiting**: Prevents abuse
- **Input Validation**: All inputs sanitized

### Data Security
- **Encryption at Rest**: Sensitive data encrypted in databases
- **Encryption in Transit**: TLS 1.3
- **PII Protection**: Personal data handling compliance
- **Audit Logging**: All sensitive operations logged

## Scalability Strategy

### Horizontal Scaling
- Each microservice can scale independently
- Load balancer distributes traffic
- Stateless services enable easy scaling

### Database Scaling
- **Read Replicas**: PostgreSQL read replicas for read-heavy operations
- **Sharding**: MongoDB horizontal sharding for analytics data
- **Caching**: Redis reduces database load

### Performance Optimization
- **CDN**: Static assets served via CDN
- **Database Indexing**: Optimized queries
- **Connection Pooling**: Efficient database connections
- **Async Processing**: Long-running tasks in background

## Monitoring & Observability

### Logging
- **Centralized Logging**: ELK Stack (Elasticsearch, Logstash, Kibana)
- **Structured Logging**: JSON format
- **Log Levels**: DEBUG, INFO, WARN, ERROR
- **Correlation IDs**: Trace requests across services

### Metrics
- **Prometheus**: Metrics collection
- **Grafana**: Visualization dashboards
- **Key Metrics**:
  - Request rate and latency
  - Error rate
  - Service health
  - Database performance
  - Cache hit rate

### Distributed Tracing
- **Jaeger/Zipkin**: Request tracing across services
- **Performance Analysis**: Identify bottlenecks

### Alerting
- **Alert Manager**: Prometheus alert manager
- **Notification Channels**: Email, Slack, PagerDuty
- **Alert Conditions**:
  - Service down
  - High error rate
  - High latency
  - Database connection issues

## Deployment Architecture

### Development Environment
- Docker Compose for local development
- All services run on localhost
- Shared databases for simplicity

### Staging Environment
- Kubernetes cluster
- Separate namespaces per environment
- Reduced resource allocation
- Mirror production setup

### Production Environment
- Kubernetes cluster (AWS EKS/Azure AKS/GCP GKE)
- Multiple availability zones
- Auto-scaling enabled
- Production-grade databases (RDS, Atlas)
- Load balancer (ALB/NLB)
- CDN (CloudFront/Cloudflare)

## Disaster Recovery

### Backup Strategy
- **Database Backups**: Daily automated backups
- **Point-in-Time Recovery**: Up to 30 days
- **Off-site Backup**: Separate region/availability zone

### High Availability
- **Multi-AZ Deployment**: Services distributed across zones
- **Database Replication**: Master-slave replication
- **Failover**: Automatic failover for critical services

### Business Continuity
- **RTO (Recovery Time Objective)**: 1 hour
- **RPO (Recovery Point Objective)**: 15 minutes
- **Disaster Recovery Plan**: Documented procedures

## Technology Choices Rationale

### Why Java for Core Services?
- Strong typing and compilation catch errors early
- Excellent ecosystem (Spring Boot, Spring Cloud)
- Great performance for transaction processing
- Enterprise-grade security features
- Large talent pool

### Why Python for Analytics/ML?
- Rich ecosystem for data science (Pandas, NumPy, Scikit-learn)
- Rapid development for ML models
- Excellent libraries for statistical analysis
- Easy integration with ML frameworks

### Why React for Frontend?
- Component-based architecture
- Virtual DOM for performance
- Large ecosystem and community
- Easy state management
- SEO-friendly with SSR options

### Why PostgreSQL?
- ACID compliance for financial data
- Strong consistency guarantees
- Rich query capabilities
- Excellent for relational data

### Why MongoDB?
- Flexible schema for analytics
- Horizontal scaling
- Good for unstructured data
- Fast read/write for time-series data

## Future Enhancements

1. **GraphQL API**: More efficient data fetching for frontend
2. **Service Mesh**: Istio for advanced traffic management
3. **Event Sourcing**: Complete audit trail of all changes
4. **CQRS Pattern**: Separate read and write models
5. **Real-time Analytics**: Apache Kafka Streams
6. **AI/ML Pipeline**: Automated model training and deployment
7. **Blockchain Integration**: Immutable rewards ledger

## Conclusion

This architecture provides a solid foundation for SpendWise to scale, evolve, and deliver value to users. The microservices approach ensures flexibility, maintainability, and the ability to adopt new technologies as needed.
