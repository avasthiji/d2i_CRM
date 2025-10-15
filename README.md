# D2i CRM - Enterprise MERN Application

A scalable, enterprise-grade MERN stack application with internal SSO (Single Sign-On) and role-based access control (RBAC).

## 🚀 Features

- **Authentication & SSO**: Internal Single Sign-On system with JWT tokens
- **Role-Based Access Control**: SuperAdmin, Admin, and User roles with granular permissions
- **Modern UI**: Built with React 18, TypeScript, and shadcn/ui components
- **RESTful API**: Express.js backend with TypeScript
- **MongoDB**: Database with Mongoose ODM
- **Scalable Architecture**: BaseController, BaseService, and QueryBuilder patterns
- **Professional Design**: Modern, responsive UI with Tailwind CSS

## 📋 Tech Stack

### Frontend
- React 18+ with TypeScript
- Vite for fast development
- shadcn/ui components
- Tailwind CSS
- Zustand for state management
- React Router for navigation
- Axios for API calls

### Backend
- Node.js 20+ with Express.js
- TypeScript
- MongoDB with Mongoose
- JWT authentication
- Winston for logging
- Joi for validation
- Bcrypt for password hashing

## 🏗️ Project Structure

```
d2i_CRM/
├── backend/
│   ├── src/
│   │   ├── config/          # Configuration files
│   │   ├── core/            # Base classes (Controller, Service, QueryBuilder)
│   │   ├── middlewares/     # Auth, validation, error handling
│   │   ├── modules/         # Feature modules (auth, user, organization)
│   │   ├── seeders/         # Database seeders
│   │   ├── utils/           # Utility functions
│   │   ├── app.ts          # Express app setup
│   │   └── server.ts       # Server entry point
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/      # UI components
    │   │   ├── ui/         # shadcn components
    │   │   ├── layout/     # Layout components
    │   │   └── common/     # Shared components
    │   ├── pages/          # Page components
    │   ├── services/       # API services
    │   ├── store/          # State management
    │   ├── hooks/          # Custom React hooks
    │   ├── types/          # TypeScript types
    │   └── utils/          # Utility functions
    └── package.json
```

## 🚦 Getting Started

### Prerequisites

- Node.js 20+
- MongoDB 6+
- npm or yarn

### Installation

1. **Clone the repository**
```bash
cd d2i_CRM
```

2. **Backend Setup**
```bash
cd backend
npm install

# Create .env file
cat > .env << EOF
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/d2i_crm
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=24h
REFRESH_TOKEN_SECRET=your-refresh-token-secret
REFRESH_TOKEN_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5173
BCRYPT_ROUNDS=10
SESSION_EXPIRY_HOURS=24
EOF

# Seed the database
npm run seed

# Start the backend
npm run dev
```

3. **Frontend Setup**
```bash
cd ../frontend
npm install

# Create .env file
echo "VITE_API_BASE_URL=http://localhost:5000/api/v1" > .env

# Start the frontend
npm run dev
```

4. **Access the application**
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api/v1

## 🔐 Default Credentials

After running the seeder, you can login with:

| Role | Email | Password |
|------|-------|----------|
| SuperAdmin | superadmin@system.com | SuperAdmin@123 |
| Admin | admin@techcorp.com | Admin@123 |
| User | user1@techcorp.com | User@123 |

## 📚 API Documentation

### Authentication Routes (`/api/v1/auth`)

- `POST /login` - Login with email/password
- `POST /register` - Register new user (admin/superadmin only)
- `POST /sso-verify` - Verify SSO token
- `POST /refresh` - Refresh access token
- `POST /logout` - Logout and invalidate token
- `GET /profile` - Get current user profile

### User Routes (`/api/v1/users`)

- `GET /` - List all users (with filters, search, pagination)
- `GET /:id` - Get user by ID
- `POST /` - Create new user
- `PUT /:id` - Update user
- `DELETE /:id` - Soft delete user
- `GET /profile` - Get current user profile
- `PUT /profile` - Update current user profile
- `POST /change-password` - Change password

### Organization Routes (`/api/v1/organizations`)

- `GET /` - List all organizations
- `GET /:id` - Get organization by ID
- `POST /` - Create new organization
- `PUT /:id` - Update organization
- `DELETE /:id` - Soft delete organization

## 🎯 Key Features

### BaseController & BaseService
Reusable base classes that provide CRUD operations out of the box:
- Create, Read, Update, Delete (soft delete)
- Automatic pagination
- Filtering and search
- Sorting
- Population of related data

### QueryBuilder
Powerful query builder for complex database queries:
- Dynamic filtering
- Full-text search across multiple fields
- Sorting (ascending/descending)
- Pagination
- Field selection
- Population

### Role-Based Access Control
Three levels of access:
- **SuperAdmin**: Full system access
- **Admin**: Manage users within their organization
- **User**: View own data and assigned resources

### SSO Implementation
- JWT-based authentication
- Session management
- Token refresh mechanism
- Cross-module authentication

## 🧪 Testing

Run the seeder to populate test data:
```bash
cd backend
npm run seed
```

To clear the database:
```bash
npm run seed:undo
```

## 📦 Build for Production

### Backend
```bash
cd backend
npm run build
npm start
```

### Frontend
```bash
cd frontend
npm run build
npm run preview
```

## 🔧 Environment Variables

### Backend (.env)
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/d2i_crm
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=24h
REFRESH_TOKEN_SECRET=your-refresh-token-secret
REFRESH_TOKEN_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5173
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
BCRYPT_ROUNDS=10
SESSION_EXPIRY_HOURS=24
```

### Frontend (.env)
```
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

## 🎨 UI Components

The application uses shadcn/ui components:
- Button
- Input
- Card
- Table
- Badge
- Label
- And more...

## 🛡️ Security Features

- Password hashing with bcrypt
- JWT token authentication
- HTTP-only cookies support
- CORS configuration
- Helmet.js security headers
- Rate limiting
- Input validation
- XSS protection

## 📈 Future Modules

The system is designed to easily add new modules:
- Tender Management
- Leave Management
- Reimbursement System
- And more...

## 🤝 Contributing

This is an enterprise template. Feel free to fork and customize for your needs.

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 👥 Support

For issues and questions, please create an issue in the repository.

---

**Built with ❤️ using the MERN stack**

