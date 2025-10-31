# 🧪 Complete API Testing Guide for Unifyr Backend

## ✅ Prerequisites

- [x] Backend server running on `http://localhost:3500`
- [x] MongoDB connected
- [x] Thunder Client extension installed

---

## 📋 Testing Steps

### **Option 1: Using Thunder Client (Recommended)**

#### Step 1: Import Collection

1. Open Thunder Client in VS Code (click the thunder icon in sidebar)
2. Click "Collections" tab
3. Click the three dots menu → "Import"
4. Select file: `Backend/thunder-tests/thunder-collection_Unifyr_API.json`
5. Collection "Unifyr API Tests" will appear

#### Step 2: Set Up Environment Variable

1. In Thunder Client, click "Env" tab
2. Create new environment: "Local"
3. Add variable:
   - Name: `token`
   - Value: (leave empty for now, will be filled after login)

#### Step 3: Run Tests in Order

**Test 1: Health Check**

- Run "Health Check" request
- ✅ Expected: Status 200, `{"status":"OK",...}`

**Test 2: Register User**

- Run "1. Register User" request
- ✅ Expected: Status 201, returns user object + token
- ⚠️ Copy the `token` value from response

**Test 3: Set Token**

- Go to "Env" tab
- Paste the token into `token` variable
- Save

**Test 4: Login User**

- Run "2. Login User" request
- ✅ Expected: Status 200, returns user + token
- 📝 Note: This tests existing user login

**Test 5: Get Current User**

- Run "3. Get Current User" request
- ✅ Expected: Status 200, returns your user details
- ⚠️ Must have token set in environment

**Test 6: Update Profile**

- Run "4. Update Profile" request
- ✅ Expected: Status 200, returns updated user
- Change values in the body as needed

**Test 7: Change Password**

- Run "5. Change Password" request
- ✅ Expected: Status 200, `{"success":true}`
- ⚠️ After this, update password in login request

**Test 8: Reset Password**

- Run "6. Reset Password (Forgot)" request
- ✅ Expected: Status 200, returns temporary password
- 📝 Use temp password to login

---

### **Option 2: Using Manual HTTP Requests**

Refer to `Backend/API_TESTING.md` for manual HTTP examples.

---

## 🎯 What Each Endpoint Tests

| Endpoint                   | Method | Tests                                                 | Protected |
| -------------------------- | ------ | ----------------------------------------------------- | --------- |
| `/api/health`              | GET    | Server health                                         | ❌ No     |
| `/api/auth/register`       | POST   | User registration, email validation, password hashing | ❌ No     |
| `/api/auth/login`          | POST   | User authentication, JWT token generation             | ❌ No     |
| `/api/auth/me`             | GET    | JWT verification, user retrieval                      | ✅ Yes    |
| `/api/auth/profile`        | PUT    | Profile update, data persistence                      | ✅ Yes    |
| `/api/auth/password`       | PUT    | Password verification, password change                | ✅ Yes    |
| `/api/auth/reset-password` | POST   | Password reset, temp password generation              | ❌ No     |

---

## ⚠️ Error Testing

### Test Invalid Scenarios:

**1. Register with existing email:**

```json
{
  "name": "Duplicate User",
  "email": "testuser@example.com", // Already exists
  "password": "password123"
}
```

Expected: 400 Bad Request - "User already exists"

**2. Login with wrong password:**

```json
{
  "email": "testuser@example.com",
  "password": "wrongpassword"
}
```

Expected: 401 Unauthorized - "Invalid credentials"

**3. Access protected route without token:**

- Remove Authorization header
- Call `/api/auth/me`
- Expected: 401 - "Not authorized, no token"

**4. Use expired/invalid token:**

- Set wrong token value
- Call `/api/auth/me`
- Expected: 401 - "Not authorized, token failed"

**5. Register with short password:**

```json
{
  "name": "Test",
  "email": "new@test.com",
  "password": "123" // Too short
}
```

Expected: 400 - "Password must be at least 6 characters"

---

## ✅ Success Checklist

After testing, you should have verified:

- [ ] Server responds to health check
- [ ] Can register new users
- [ ] Duplicate registration is prevented
- [ ] Can login with valid credentials
- [ ] Invalid credentials are rejected
- [ ] JWT tokens are generated
- [ ] Protected routes require authentication
- [ ] Can retrieve current user info
- [ ] Can update user profile
- [ ] Can change password
- [ ] Old password verification works
- [ ] Can reset forgotten password
- [ ] Temporary passwords work

---

## 📊 Expected Response Times

- Health Check: < 50ms
- Register: < 500ms (includes password hashing)
- Login: < 500ms (includes password comparison)
- Protected Routes: < 100ms
- Password Operations: < 500ms (includes hashing)

---

## 🔍 Monitoring Tips

1. **Watch Server Logs**: Terminal shows all requests
2. **Check MongoDB**: Use MongoDB Compass to see created users
3. **Inspect Tokens**: Use jwt.io to decode JWT tokens
4. **Thunder Client History**: Review all past requests

---

## 🚀 Next Steps

Once all auth endpoints are working:

1. ✅ Create Order endpoints
2. ✅ Create Admin endpoints
3. ✅ Test order CRUD operations
4. ✅ Test admin features
5. ✅ Connect frontend to backend

---

## 💡 Troubleshooting

**Problem: Can't connect to server**

- Check if server is running: `npm run dev`
- Verify port 3500 is not in use
- Check `.env` file exists

**Problem: MongoDB connection failed**

- Verify `MONGO_URI` in `.env`
- Check internet connection (for MongoDB Atlas)
- Verify MongoDB cluster is running

**Problem: Token not working**

- Ensure token is copied completely
- Check Authorization format: `Bearer <token>`
- Verify token hasn't expired (30 days)

**Problem: 500 Server Error**

- Check server logs in terminal
- Verify MongoDB connection
- Check `.env` variables are set

---

Server is ready at: **http://localhost:3500** 🎉
