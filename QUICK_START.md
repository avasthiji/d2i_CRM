# D2i CRM - Quick Start Guide

## ✅ Current Status

**Backend**: ✅ **RUNNING** on http://localhost:5001  
**Frontend**: ⏳ Ready to start  
**Database**: ✅ Seeded with demo data  

## 🚀 Start the Frontend

Open a **NEW terminal** and run:

```bash
cd /Users/abhisheksaraswst/Desktop/crm/d2i_CRM/frontend
npm install
npm run dev
```

Then open your browser to: **http://localhost:5173**

## 🔐 Login Credentials

| Role | Email | Password |
|------|-------|----------|
| **SuperAdmin** | superadmin@system.com | SuperAdmin@123 |
| **Admin (Tech Corp)** | admin@techcorp.com | Admin@123 |
| **Admin (Business Solutions)** | admin@businesssolutions.com | Admin@123 |
| **Admin (Startup Hub)** | admin@startuphub.com | Admin@123 |
| **User** | user1@techcorp.com | User@123 |

## 📡 API Endpoints

Backend API: `http://localhost:5001/api/v1`

- Health: `GET /health`
- Login: `POST /auth/login`
- Register: `POST /auth/register`
- Users: `GET /users`
- Profile: `GET /users/profile`
- Organizations: `GET /organizations`

## 🧪 Test the Backend

```bash
# Health Check
curl http://localhost:5001/health

# Login Test
curl -X POST http://localhost:5001/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"superadmin@system.com","password":"SuperAdmin@123"}'
```

## 📊 What's Been Created

### Backend
- ✅ Express.js server with TypeScript
- ✅ MongoDB connection
- ✅ JWT authentication with SSO
- ✅ Role-based access control (SuperAdmin, Admin, User)
- ✅ BaseController & BaseService patterns
- ✅ QueryBuilder for advanced filtering
- ✅ 15 users across 3 organizations

### Frontend (Ready to Start)
- React 18 with TypeScript
- Vite for fast development
- shadcn/ui components
- Zustand state management
- Axios with interceptors
- Protected routes

## 🎯 What to Do Next

1. **Start the frontend** (see command above)
2. **Login** with SuperAdmin credentials
3. **Explore** the dashboard
4. **Manage users** (Admin/SuperAdmin only)
5. **View profile** page
6. **Test** different user roles

## 🔧 Important Files

- Backend: `/Users/abhisheksaraswst/Desktop/crm/d2i_CRM/backend`
- Frontend: `/Users/abhisheksaraswst/Desktop/crm/d2i_CRM/frontend`
- Backend .env: `backend/.env` (PORT=5001)
- Frontend .env: `frontend/.env` (API=http://localhost:5001/api/v1)

## 💡 Tips

- Backend runs on **port 5001** (changed from 5000 due to macOS AirPlay)
- Frontend will run on **port 5173**
- MongoDB runs on **port 27017**
- All passwords for demo accounts follow the pattern: `Role@123`

## 🐛 Troubleshooting

If backend isn't responding:
```bash
# Check if running
lsof -i :5001

# Restart backend
cd backend
pkill -f nodemon
npm run dev
```

If frontend has issues:
```bash
cd frontend
rm -rf node_modules
npm install
npm run dev
```

## 📚 Documentation

- Main README: `README.md`
- Setup Guide: `SETUP_GUIDE.md`
- Backend README: `backend/README.md`
- Frontend README: `frontend/README.md`

---

**Everything is ready! Just start the frontend and begin developing! 🚀**

