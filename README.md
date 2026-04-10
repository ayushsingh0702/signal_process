# RF Signal Classification and Monitoring

A full-stack web application for classifying RF signals using machine learning.

## Tech Stack
- Frontend: HTML, CSS, JavaScript (Chart.js)
- Backend: Spring Boot (REST API)
- ML Model: Python Flask (Decision Tree Classifier)
- Database: MySQL

## Setup Instructions

### Prerequisites
- Java 17
- Python 3.8+
- MySQL
- Maven
- Node.js (for serving frontend, optional)

### 1. Database Setup
Run the SQL script to create the database:
```bash
mysql -u root -p < database/init.sql
```

### 2. ML API Setup
```bash
cd ml-api
pip install -r requirements.txt
python train_model.py
python app.py
```
The ML API will run on http://localhost:5000

### 3. Backend Setup
```bash
cd backend
mvn clean install
mvn spring-boot:run
```
The backend will run on http://localhost:8080

### 4. Frontend
Serve the frontend files using a static server or open index.html directly in browser.

For example, using Python:
```bash
cd frontend
python -m http.server 3000
```
Then open http://localhost:3000

## Features
- Signal prediction with ML model
- History dashboard with charts
- Dataset viewing and download
- Interference alerts
- Auto simulation

## API Endpoints
- POST /predict: Predict signal type
- GET /history: Get signal history
- GET /dataset: Get training dataset