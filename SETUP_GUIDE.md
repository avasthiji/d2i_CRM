# D2i CRM - Complete Setup Guide

This guide will walk you through setting up the entire D2i CRM application from scratch.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: Version 20 or higher
- **MongoDB**: Version 6 or higher
- **npm**: Comes with Node.js
- **Git**: For version control

### Verify Installation

```bash
node --version  # Should be v20.x or higher
npm --version   # Should be v10.x or higher
mongod --version # Should be v6.x or higher
```

## 🚀 Step-by-Step Setup

### Step 1: Start MongoDB

Make sure MongoDB is running on your system:

```bash
# macOS (with Homebrew)
brew services start mongodb-community

# Linux (systemd)
sudo systemctl start mongod

# Windows
# Start MongoDB service from Services app or:
net start MongoDB
```

Verify MongoDB is running:
```bash
mongosh
# Should connect successfully
```

### Step 2: Backend Setup

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create environment file:**
```bash
cat > .env << 'EOF'
# Server Configuration
NODE_ENV=development
PORT=5000

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/d2i_crm

# JWT Configuration
JWT_SECRET=d2i-crm-secret-key-change-in-production-2024
JWT_EXPIRES_IN=24h
REFRESH_TOKEN_SECRET=d2i-crm-refresh-secret-key-change-in-production-2024
REFRESH_TOKEN_EXPIRES_IN=7d

# CORS Configuration
FRONTEND_URL=http://localhost:5173

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Bcrypt
BCRYPT_ROUNDS=10

# Session Configuration
SESSION_EXPIRY_HOURS=24
EOF
```

4. **Seed the database:**
```bash
npm run seed
```

You should see output like:
```
✓ Created 3 organizations
✓ Created 15 users

=== LOGIN CREDENTIALS ===
SuperAdmin: superadmin@system.com / SuperAdmin@123
Admin: admin@techcorp.com / Admin@123
...
```

5. **Start the backend server:**
```bash
npm run dev
```

The backend should now be running on `http://localhost:5000`

### Step 3: Frontend Setup

Open a **new terminal** and:

1. **Navigate to frontend directory:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create environment file:**
```bash
echo "VITE_API_BASE_URL=http://localhost:5000/api/v1" > .env
```

4. **Start the frontend:**
```bash
npm run dev
```

The frontend should now be running on `http://localhost:5173`

### Step 4: Access the Application

1. Open your browser and go to: `http://localhost:5173`
2. You should see the login page
3. Use one of the demo credentials to login

## 🔐 Demo Accounts

After seeding, you can login with these accounts:

### SuperAdmin Account
- **Email**: superadmin@system.com
- **Password**: SuperAdmin@123
- **Access**: Full system access, all organizations

### Admin Accounts
- **Tech Corp Admin**
  - Email: admin@techcorp.com
  - Password: Admin@123
  
- **Business Solutions Admin**
  - Email: admin@businesssolutions.com
  - Password: Admin@123

### User Accounts
- **Email**: user1@techcorp.com
- **Password**: User@123
- (And many more - check seeder output)

## 🧪 Testing the Application

### Test Authentication
1. Login with SuperAdmin credentials
2. You should be redirected to the Dashboard
3. Your name and role should appear in the header

### Test User Management (Admin/SuperAdmin only)
1. Click on "Users" in the sidebar
2. You should see a list of all users
3. Try the search functionality
4. Try pagination
5. Click edit on a user to see the details

### Test Role-Based Access
1. Logout
2. Login as a regular User (user1@techcorp.com)
3. Notice that "Users" menu is not visible
4. Only Dashboard and Profile are accessible

### Test Profile Page
1. Click on the user icon in the header
2. View your profile information
3. See account status and details

## 🔍 Verify Installation

### Check Backend Health
```bash
curl http://localhost:5000/health
```

Should return:
```json
{
  "status": "OK",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "uptime": 123.456
}
```

### Check API Endpoints
```bash
# Login (should return tokens)
curl -X POST http://localhost:5000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"superadmin@system.com","password":"SuperAdmin@123"}'
```

### Check Frontend
Navigate to `http://localhost:5173` - you should see the login page with:
- D2i CRM logo
- Email and password fields
- Demo credentials displayed
- Professional blue gradient background

## 🛠️ Common Issues & Solutions

### Issue: MongoDB Connection Failed

**Error**: `MongooseServerSelectionError: connect ECONNREFUSED`

**Solution**:
```bash
# Check if MongoDB is running
mongosh

# If not, start it:
# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

### Issue: Port Already in Use

**Error**: `Error: listen EADDRINUSE: address already in use :::5000`

**Solution**:
```bash
# Find and kill the process using port 5000
# macOS/Linux
lsof -ti:5000 | xargs kill -9

# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Or change PORT in backend/.env to a different port
```

### Issue: Frontend Can't Connect to Backend

**Error**: Network errors in browser console

**Solution**:
1. Check backend is running: `curl http://localhost:5000/health`
2. Verify `VITE_API_BASE_URL` in frontend/.env
3. Check CORS settings in backend allow `http://localhost:5173`

### Issue: JWT Secret Error

**Error**: `secretOrPrivateKey must have a value`

**Solution**:
Make sure the `.env` file in backend has:
```
JWT_SECRET=your-secret-key-here
REFRESH_TOKEN_SECRET=your-refresh-secret-here
```

### Issue: Seeder Errors

**Error**: Validation errors during seeding

**Solution**:
```bash
# Clear the database and try again
npm run seed:undo
npm run seed
```

## 📊 Database Structure

After seeding, your MongoDB will have:

### Collections
- `users` - 16 users (1 superadmin, 3 admins, 12 users)
- `organizations` - 3 organizations
- `sessions` - Empty (populated on login)

### Sample Data
- **Organizations**: Tech Corp, Business Solutions Inc, Startup Hub
- **Departments**: Engineering, Sales, Marketing, HR, etc.
- **Roles**: superadmin, admin, user

## 🎯 Next Steps

After successful setup:

1. **Explore the Dashboard**
   - View statistics cards
   - Check recent activity
   - Try quick actions

2. **Manage Users** (as Admin/SuperAdmin)
   - Create new users
   - Edit existing users
   - Search and filter
   - Manage roles

3. **Test Different Roles**
   - Login as different users
   - Notice different permissions
   - Test role-based UI elements

4. **Customize**
   - Add new fields to models
   - Create new API endpoints
   - Add new pages
   - Customize the UI

## 🔒 Production Deployment

Before deploying to production:

1. **Update Environment Variables**
   - Use strong JWT secrets
   - Use production MongoDB URI
   - Update CORS settings
   - Enable rate limiting

2. **Build Applications**
```bash
# Backend
cd backend
npm run build
npm start

# Frontend
cd frontend
npm run build
# Deploy dist/ folder to static hosting
```

3. **Security Checklist**
   - [ ] Change all default secrets
   - [ ] Use HTTPS
   - [ ] Enable rate limiting
   - [ ] Set up monitoring
   - [ ] Configure backups
   - [ ] Review CORS settings
   - [ ] Enable logging

## 📚 Additional Resources

- **Backend API**: http://localhost:5000/api/v1
- **Frontend**: http://localhost:5173
- **MongoDB**: mongodb://localhost:27017/d2i_crm

### Documentation
- [Backend README](./backend/README.md)
- [Frontend README](./frontend/README.md)
- [Main README](./README.md)

## 🆘 Getting Help

If you encounter issues:

1. Check the console/terminal for error messages
2. Verify all prerequisites are installed
3. Ensure MongoDB is running
4. Check environment variables
5. Review the Common Issues section above

## ✅ Success Checklist

- [ ] MongoDB is running
- [ ] Backend started without errors
- [ ] Frontend started without errors
- [ ] Can access login page
- [ ] Can login with demo credentials
- [ ] Dashboard loads correctly
- [ ] Can navigate between pages
- [ ] User list shows data (admin/superadmin)
- [ ] Profile page displays correctly
- [ ] Can logout successfully

## 🎉 Congratulations!

If you've completed all steps successfully, you now have a fully functional enterprise MERN application with:
- ✅ Authentication & SSO
- ✅ Role-based access control
- ✅ Modern React frontend
- ✅ RESTful API backend
- ✅ MongoDB database
- ✅ Professional UI

Start building your business modules on top of this foundation!

---

**Need help?** Check the README files or create an issue in the repository.

