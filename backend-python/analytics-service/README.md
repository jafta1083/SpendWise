# Analytics Service

## Overview
The Analytics Service provides spending pattern analysis, cash flow analysis, and financial health scoring using data science techniques.

## Features
- Spending pattern analysis
- Cash flow tracking and analysis
- Financial health score calculation
- Trend analysis and predictions
- Category-wise spending breakdown
- Savings rate calculation

## Tech Stack
- Python 3.9+
- Flask
- Pandas & NumPy
- MongoDB
- Scipy & Matplotlib

## Installation

### Create Virtual Environment
```bash
cd backend-python/analytics-service
python -m venv venv

# Windows
venv\Scripts\activate

# Linux/Mac
source venv/bin/activate
```

### Install Dependencies
```bash
pip install -r requirements.txt
```

### Setup Environment
```bash
cp .env.example .env
# Edit .env with your configuration
```

## Running the Service

```bash
python app.py
```

The service will start on **port 5001**.

## API Endpoints

### Analytics
- `GET /analytics/spending-patterns/<user_id>?period=month` - Get spending patterns
- `GET /analytics/cash-flow/<user_id>` - Get cash flow analysis
- `GET /analytics/financial-health/<user_id>` - Get financial health score
- `GET /analytics/trends/<user_id>` - Get spending trends
- `GET /analytics/category-breakdown/<user_id>` - Get category breakdown
- `GET /analytics/savings-rate/<user_id>` - Calculate savings rate

### Health
- `GET /health` - Service health check

## Sample Response

### Financial Health Score
```json
{
  "success": true,
  "data": {
    "user_id": 1,
    "score": 75.5,
    "rating": "Good",
    "factors": {
      "savings_rate": 25.5,
      "spending_consistency": 85.3,
      "income": 5000.0,
      "expense": 3725.0
    }
  }
}
```

## Testing
```bash
# Install test dependencies
pip install pytest pytest-flask

# Run tests
pytest
```

## Docker
```bash
docker build -t spendwise-analytics .
docker run -p 5001:5001 spendwise-analytics
```
