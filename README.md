# 🚀 BFHL Microservice API  
**Qualifier 1 | Chitkara University 2026 | Class of 2027**

---

## 📌 Overview

This project implements two public REST APIs as required for **Qualifier 1 – Chitkara University 2026**.  
The application is built using **Node.js with TypeScript**, follows a clean microservice-style structure, and includes robust validation, error handling, and AI integration with graceful fallback.

---

## 🎯 Objective

Develop and deploy the following APIs:

- `POST /bfhl`
- `GET /health`

Evaluation focuses on:
- Strict response structure
- Correct HTTP status codes
- Robust input validation
- Graceful error handling
- Security guardrails
- Public accessibility

---

## 🛠 Tech Stack

- Node.js
- TypeScript
- Express.js
- Axios
- dotenv
- nodemon
- Google Gemini API (with fallback)

---

## 📂 Folder Structure

bfhl/
│
├── src/
│   ├── controllers/
│   │   └── bfhl.controller.ts
│   │   └── health.controller.ts
│   │
│   ├── routes/
│   │   └── bfhl.routes.ts
│   │   └── health.routes.ts
│   │
│   ├── services/
│   │   ├── math.service.ts
│   │   └── ai.service.ts
│   │   └── prime.service.ts
│   │   └── fibonacci.service.ts
│   │
│   ├── middlewares/
│   │   └── error.middlewares.ts
│   │
│   ├── types/
│   │   └── bfhl.types.ts
│   ├── app.ts
│   └── server.ts
│
├── .env
├── package.json
├── tsconfig.json
├── nodemon.json
└── README.md



---

## 🔗 API Endpoints

### ✅ GET `/health`

**Description:**  
Health check endpoint.

**Response:**
```json
{
  "is_success": true,
  "official_email": "subhradip1513.be23@chitkarauniversity.edu.in"
}
Status Code: 200 OK

✅ POST /bfhl
Description:
Accepts exactly one key per request.

Supported keys:

fibonacci

prime

lcm

hcf

AI

📥 Request & 📤 Response Examples
Fibonacci
Request

{
  "fibonacci": 7
}
Response

{
  "is_success": true,
  "official_email": "subhradip1513.be23@chitkarauniversity.edu.in",
  "data": [0,1,1,2,3,5,8]
}
Prime Numbers
Request

{
  "prime": [2,4,7,9,11]
}
Response

{
  "is_success": true,
  "official_email": "subhradip1513.be23@chitkarauniversity.edu.in",
  "data": [2,7,11]
}
LCM
Request

{
  "lcm": [12,18,24]
}
Response

{
  "is_success": true,
  "official_email": "subhradip1513.be23@chitkarauniversity.edu.in",
  "data": 72
}
HCF
Request

{
  "hcf": [24,36,60]
}
Response

{
  "is_success": true,
  "official_email": "subhradip1513.be23@chitkarauniversity.edu.in",
  "data": 12
}
AI Question
Request

{
  "AI": "What is the capital of India?"
}
Response

{
  "is_success": true,
  "official_email": "subhradip1513.be23@chitkarauniversity.edu.in",
  "data": "Delhi"
}
The AI service uses Google Gemini. If the external AI API is unavailable, a safe fallback response is returned without crashing the application.

🔐 Environment Variables
Create a .env file in the project root:

PORT=3000
GEMINI_API_KEY=your_api_key_here
▶️ Running the Project
Install dependencies
npm install
Run in development mode
npm run dev
Build & run in production
npm run build
npm start
🧪 Testing
APIs can be tested using Postman or curl.

Base URL (local):

http://localhost:3000
