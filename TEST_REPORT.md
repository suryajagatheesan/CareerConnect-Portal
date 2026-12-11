
# Internship Board – Test Report

## 1. Project Information
Project Name: Internship Board
Testing Type: API and Functional Testing
Backend: Node.js and Express
Database: SQLite

## 2. API Testing

| Test Case | Expected Result |
|---|---|
| Fetch internships | Status 200 |
| Submit valid application | Status 201 |
| Submit invalid application | Status 400 |
| Invalid email | Rejected |
| Invalid phone number | Rejected |
| Invalid resume URL | Rejected |

## 3. Security Testing

- Server-side validation using Zod
- Helmet security headers
- Express rate limiting
- Parameterized SQL queries
- JSON request size restriction

## 4. Automated Testing

Test framework: Jest
API testing library: Supertest

Test cases:
1. Fetch all internships
2. Reject invalid application
3. Accept valid application

## 5. Conclusion

The Internship Board application includes internship listing, student application submission, database integration, input validation and API security features.
