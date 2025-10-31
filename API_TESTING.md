# Unifyr Backend API Testing Guide

## Setup

1. Make sure backend server is running: `npm run dev`
2. Server should be on: http://localhost:3500
3. Use Thunder Client (already installed) or REST Client extension

---

## 1. HEALTH CHECK

### GET Health Status

GET http://localhost:3500/api/health

---

## 2. AUTHENTICATION ENDPOINTS

### 2.1 Register New User

POST http://localhost:3500/api/auth/register
Content-Type: application/json

{
"name": "Test User",
"email": "testuser@example.com",
"password": "password123"
}

### 2.2 Login User

POST http://localhost:3500/api/auth/login
Content-Type: application/json

{
"email": "testuser@example.com",
"password": "password123"
}

### 2.3 Get Current User (Protected - Need Token)

# First login and copy the token, then use it below

GET http://localhost:3500/api/auth/me
Authorization: Bearer YOUR_TOKEN_HERE

### 2.4 Update Profile (Protected - Need Token)

PUT http://localhost:3500/api/auth/profile
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
"name": "Updated Name",
"phone": "+1234567890",
"address": "123 Main St",
"city": "New York",
"country": "USA",
"bio": "This is my bio"
}

### 2.5 Change Password (Protected - Need Token)

PUT http://localhost:3500/api/auth/password
Authorization: Bearer YOUR_TOKEN_HERE
Content-Type: application/json

{
"currentPassword": "password123",
"newPassword": "newpassword123"
}

### 2.6 Reset Password (Forgot Password)

POST http://localhost:3500/api/auth/reset-password
Content-Type: application/json

{
"email": "testuser@example.com"
}

---

## TESTING WORKFLOW

### Step 1: Register a new user

1. Use endpoint 2.1 to register
2. Save the returned token

### Step 2: Login

1. Use endpoint 2.2 to login
2. Copy the token from response

### Step 3: Test Protected Routes

1. Replace "YOUR_TOKEN_HERE" with actual token
2. Test endpoints 2.3, 2.4, 2.5

### Step 4: Test Password Reset

1. Use endpoint 2.6
2. Note the temporary password returned
3. Login with the temporary password

---

## EXPECTED RESPONSES

### Success Response Format:

{
"success": true,
"user": { ... },
"token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}

### Error Response Format:

{
"message": "Error description here"
}

---

## TESTING TIPS

1. Start with health check to ensure server is running
2. Register a new user first
3. Login to get a JWT token
4. Use that token for all protected routes
5. Token format: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`
6. Tokens expire in 30 days

---

## COMMON ERRORS TO TEST

### 400 Bad Request

- Missing required fields
- Invalid email format
- Password too short (< 6 characters)

### 401 Unauthorized

- Invalid credentials
- Missing token
- Expired token

### 404 Not Found

- User not found (reset password)

### 500 Server Error

- Database connection issues
- Server errors
