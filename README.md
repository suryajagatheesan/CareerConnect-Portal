
# Internship Board

## Project Overview
Internship Board is a web application that allows students to explore internship opportunities and submit applications online.

## Features
- Display available internships
- View company and internship details
- Student application form
- Frontend and backend validation
- SQLite database integration
- Secure API endpoints
- Rate limiting
- Secure HTTP headers
- Loading and error messages

## Technologies Used

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js
- SQLite3
- Zod

### Security
- Helmet
- Express Rate Limit
- CORS
- Parameterized SQL queries

## Project Structure

Internship-Board/
- Backend/
  - database/
    - db.js
  - server.js
  - package.json
- frontend/
  - index.html
  - style.css
  - script.js
- README.md
- SECURITY.md

## Installation

### Step 1: Install Node.js
Download Node.js from https://nodejs.org/

### Step 2: Open the backend folder

Open the terminal inside the project folder and run:

cd Backend

### Step 3: Install dependencies

npm install

### Step 4: Start the server

npm start

### Step 5: Open the website

http://localhost:5000

## API Endpoints

### Get all internships
GET /api/internships

### Submit an application
POST /api/applications

## Database

SQLite database stores:
- Internship information
- Student application details

The database is created automatically when the backend starts.

## Security

- Server-side input validation
- Secure HTTP headers
- API rate limiting
- Parameterized SQL queries
- Request body size restriction

## Testing

- Internship API tested
- Application form tested
- Invalid application validation tested

## Author

Internship Board Project
