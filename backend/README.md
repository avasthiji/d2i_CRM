# D2i CRM Backend

Enterprise-grade Node.js backend with TypeScript, Express, and MongoDB.

## 🚀 Features

- **TypeScript**: Full type safety
- **Express.js**: Web framework
- **MongoDB & Mongoose**: Database
- **JWT Authentication**: Secure token-based auth
- **Role-Based Access Control**: SuperAdmin, Admin, User
- **BaseController & BaseService**: Reusable patterns
- **QueryBuilder**: Advanced filtering and pagination
- **Validation**: Joi schema validation
- **Logging**: Winston logger
- **Security**: Helmet, CORS, Rate limiting

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/
│   │   ├── database.ts         # MongoDB connection
│   │   ├── constants.ts        # Application constants
│   │   └── environment.ts      # Environment variables
│   ├── core/
│   │   ├── BaseController.ts   # Base controller class
│   │   ├── BaseService.ts      # Base service class
│   │   ├── QueryBuilder.ts     # Query builder utility
│   │   └── ResponseHandler.ts  # Response formatter
│   ├── middlewares/
│   │   ├── auth.middleware.ts  # Authentication
│   │   ├── role.middleware.ts  # Authorization
│   │   ├── validation.middleware.ts
│   │   └── errorHandler.middleware.ts
│   ├── modules/
│   │   ├── auth/              # Authentication module
│   │   ├── user/              # User management
│   │   ├── organization/      # Organization management
│   │   └── session/           # Session management
│   ├── utils/
│   │   ├── jwt.util.ts        # JWT utilities
│   │   ├── encryption.util.ts # Password hashing
│   │   ├── logger.util.ts     # Winston logger
│   │   └── validators.util.ts # Common validators
│   ├── seeders/
│   │   ├── index.ts           # Main seeder
│   │   ├── user.seeder.ts     # User data
│   │   └── organization.seeder.ts
│   ├── types/
│   │   └── express.d.ts       # Express type extensions
│   ├── app.ts                 # Express app setup
│   └── server.ts              # Server entry point
├── logs/                      # Log files
├── package.json
├── tsconfig.json
└── nodemon.json
```

## 🛠️ Installation

```bash
# Install dependencies
npm install

# Create .env file (see .env.example)
cp .env.example .env

# Update .env with your configuration
```

## 🏃 Running the Application

```bash
# Development
npm run dev

# Build
npm run build

# Production
npm start

# Seed database
npm run seed

# Clear database
npm run seed:undo
```

## 📡 API Endpoints

### Authentication (`/api/v1/auth`)
- POST `/login` - Login
- POST `/register` - Register (admin only)
- POST `/sso-verify` - Verify SSO token
- POST `/refresh` - Refresh token
- POST `/logout` - Logout
- GET `/profile` - Get profile

### Users (`/api/v1/users`)
- GET `/` - List users
- GET `/:id` - Get user
- POST `/` - Create user
- PUT `/:id` - Update user
- DELETE `/:id` - Delete user
- GET `/profile` - Current user profile
- PUT `/profile` - Update profile
- POST `/change-password` - Change password

### Organizations (`/api/v1/organizations`)
- GET `/` - List organizations
- GET `/:id` - Get organization
- POST `/` - Create organization
- PUT `/:id` - Update organization
- DELETE `/:id` - Delete organization

## 🔐 Authentication

The API uses JWT Bearer tokens:

```bash
Authorization: Bearer <token>
```

## 🎯 Core Patterns

### BaseController
Provides CRUD operations:
- `create()` - Create resource
- `getAll()` - List with pagination
- `getById()` - Get single resource
- `update()` - Update resource
- `delete()` - Soft delete resource

### BaseService
Database operations:
- `create()` - Create document
- `findAll()` - Query with filters
- `findById()` - Find by ID
- `update()` - Update document
- `softDelete()` - Soft delete

### QueryBuilder
Advanced querying:
- `filter()` - Apply filters
- `search()` - Full-text search
- `sort()` - Sorting
- `paginate()` - Pagination
- `populate()` - Join relations
- `select()` - Field selection

## 🛡️ Security

- Bcrypt password hashing (10 rounds)
- JWT tokens with expiration
- Session management
- Input validation (Joi)
- Rate limiting
- CORS protection
- Helmet security headers
- XSS prevention

## 📝 Logging

Winston logger with levels:
- `error` - Error messages
- `warn` - Warning messages
- `info` - Info messages
- `http` - HTTP requests
- `debug` - Debug messages

Logs are stored in:
- `logs/error.log` - Error logs
- `logs/all.log` - All logs

## 🗄️ Database

### Models
- **User**: User accounts
- **Organization**: Organizations/tenants
- **Session**: Active sessions

### Features
- Soft deletes (isDeleted flag)
- Timestamps (createdAt, updatedAt)
- Audit fields (createdBy, updatedBy)
- Indexes for performance
- Virtual fields
- Schema validation

## 📊 Seeder Data

Run `npm run seed` to create:
- 1 SuperAdmin
- 3 Organizations
- 3 Admin users (1 per org)
- 15 Regular users

## 🔧 Environment Variables

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/d2i_crm
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=24h
REFRESH_TOKEN_SECRET=your-refresh-secret
REFRESH_TOKEN_EXPIRES_IN=7d
FRONTEND_URL=http://localhost:5173
BCRYPT_ROUNDS=10
SESSION_EXPIRY_HOURS=24
```

## 📦 Dependencies

### Production
- express - Web framework
- mongoose - MongoDB ODM
- jsonwebtoken - JWT tokens
- bcrypt - Password hashing
- joi - Validation
- winston - Logging
- helmet - Security
- cors - CORS support
- express-rate-limit - Rate limiting

### Development
- typescript - TypeScript
- nodemon - Auto-reload
- ts-node - TypeScript execution

## 🚀 Deployment

1. Build the project:
```bash
npm run build
```

2. Set environment variables for production

3. Start the server:
```bash
npm start
```

## 📈 Performance

- MongoDB indexes on frequently queried fields
- Connection pooling
- Query optimization with QueryBuilder
- Efficient pagination
- Caching headers

## 🧪 Testing

The seeder provides comprehensive test data:
- Multiple organizations
- Users with different roles
- Various departments and settings

## 📄 License

MIT

