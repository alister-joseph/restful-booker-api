# Restful Booker API Testing - Playwright

API automation testing framework for Restful Booker using Playwright.

## 🛠️ Tech Stack

- **Playwright** - API testing framework
- **JavaScript** - Programming language
- **Node.js** - Runtime environment

## 📋 Project Overview

This project demonstrates end-to-end API testing for the Restful Booker hotel booking API. Covers all CRUD operations, authentication, and negative scenarios.

## ✨ Features

- ✅ Health check (Ping)
- ✅ GET requests (List & specific booking)
- ✅ POST request (Create booking)
- ✅ Authentication (Token generation)
- ✅ PUT request (Full update)
- ✅ PATCH request (Partial update)
- ✅ DELETE request (with verification)
- ✅ Negative testing scenarios

## 📂 Project Structure

restful-booker-api/
├── tests/
│   ├── ping.spec.js
│   ├── getBooking.spec.js
│   ├── createBooking.spec.js
│   ├── auth.spec.js
│   ├── updateBooking.spec.js
│   ├── deleteBooking.spec.js
│   └── negativeTests.spec.js
├── playwright.config.js
├── package.json
└── README.md

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm

### Installation

git clone https://github.com/alister-joseph/restful-booker-api.git
cd restful-booker-api
npm install

### Run Tests

# Run all tests
npx playwright test

# Run specific test file
npx playwright test tests/ping.spec.js

# View HTML report
npx playwright show-report

## 📊 Test Coverage

### Positive Tests
- API health check
- Fetch all bookings
- Fetch booking by ID
- Create new booking
- Generate auth token
- Update booking (PUT)
- Partial update (PATCH)
- Delete booking with verification

### Negative Tests
- Invalid authentication
- Non-existent booking ID
- Unauthorized update attempt
- Unauthorized delete attempt

## 🎯 Key Concepts Demonstrated

- HTTP methods (GET, POST, PUT, PATCH, DELETE)
- Token-based authentication
- Request/Response validation
- Status code verification
- Response body assertions
- Negative test scenarios

## 👤 Author

**Alister Reynold Joseph**
QA Analyst | Playwright Automation | API Testing | Manual Testing

## 📄 API Documentation

[Restful Booker API Docs](https://restful-booker.herokuapp.com/apidoc/index.html)