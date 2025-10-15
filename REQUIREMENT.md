# Enterprise MERN Application with Role-Based Access Control

## Project Overview
Create a scalable, enterprise-grade MERN stack application that serves as a foundation for multiple business modules (Tender Management, Leave Management, Reimbursement, etc.). The application should follow best practices with a modern, professional UI and robust backend architecture.

## Tech Stack
- **Frontend**: React 18+ with TypeScript, Vite
- **Backend**: Node.js 20+ with Express.js and TypeScript
- **Database**: MongoDB with Mongoose
- **UI Library**: shadcn/ui with Tailwind CSS
- **Authentication**: Internal SSO (Single Sign-On) system

## Core Requirements

### 1. Database & Models
- Use MongoDB with Mongoose ODM
- Implement soft deletes (isDeleted flag)
- Add timestamps (createdAt, updatedAt, createdBy, updatedBy)
- Create the following models with proper relationships:

**User Schema**:
```javascript
{
  email, password (hashed), firstName, lastName,
  role: ['superadmin', 'admin', 'user'],
  isActive, isDeleted, lastLogin,
  ssoToken, tokenExpiry,
  profileImage, phone, department,
  timestamps, audit fields
}
```

**Organization/Tenant Schema**:
```javascript
{
  name, code, domain, settings,
  isActive, subscriptionType,
  modules: ['tender', 'leave', 'reimbursement'],
  timestamps, audit fields
}
```

**Session Schema** (for SSO):
```javascript
{
  userId, token, expiresAt,
  deviceInfo, ipAddress,
  isActive, lastActivity
}
```

### 2. Backend Architecture (Best Practices)

#### Folder Structure:
```
backend/
├── src/
│   ├── config/
│   │   ├── database.ts
│   │   ├── constants.ts
│   │   └── environment.ts
│   ├── core/
│   │   ├── BaseController.ts
│   │   ├── BaseService.ts
│   │   ├── QueryBuilder.ts
│   │   └── ResponseHandler.ts
│   ├── middlewares/
│   │   ├── auth.middleware.ts
│   │   ├── role.middleware.ts
│   │   ├── validation.middleware.ts
│   │   └── errorHandler.middleware.ts
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── auth.routes.ts
│   │   │   ├── auth.validator.ts
│   │   │   └── auth.types.ts
│   │   ├── user/
│   │   │   ├── user.controller.ts
│   │   │   ├── user.service.ts
│   │   │   ├── user.routes.ts
│   │   │   ├── user.model.ts
│   │   │   └── user.validator.ts
│   │   └── organization/
│   ├── utils/
│   │   ├── jwt.util.ts
│   │   ├── encryption.util.ts
│   │   ├── logger.util.ts
│   │   └── validators.util.ts
│   ├── seeders/
│   │   ├── index.ts
│   │   ├── user.seeder.ts
│   │   └── organization.seeder.ts
│   ├── types/
│   │   └── express.d.ts
│   ├── app.ts
│   └── server.ts
└── package.json
```

#### BaseController Implementation:
```typescript
abstract class BaseController {
  protected service: BaseService;
  
  create = asyncHandler(async (req, res) => {
    // Implementation with validation, service call, response
  });
  
  getAll = asyncHandler(async (req, res) => {
    // Implement with QueryBuilder for filtering, sorting, pagination
  });
  
  getById = asyncHandler(async (req, res) => {});
  update = asyncHandler(async (req, res) => {});
  delete = asyncHandler(async (req, res) => {}); // Soft delete
}
```

#### BaseService Implementation:
```typescript
abstract class BaseService<T> {
  protected model: Model<T>;
  
  async create(data: Partial<T>): Promise<T>;
  async findAll(queryBuilder: QueryBuilder): Promise<{data: T[], total: number}>;
  async findById(id: string): Promise<T | null>;
  async update(id: string, data: Partial<T>): Promise<T | null>;
  async softDelete(id: string): Promise<boolean>;
  async findOne(filter: any): Promise<T | null>;
}
```

#### QueryBuilder Implementation:
```typescript
class QueryBuilder {
  private query: any;
  
  constructor(model: Model) {
    this.query = model.find();
  }
  
  filter(filters: object): this;
  search(searchTerm: string, fields: string[]): this;
  sort(sortBy: string, order: 'asc' | 'desc'): this;
  paginate(page: number, limit: number): this;
  populate(fields: string[]): this;
  select(fields: string[]): this;
  exec(): Promise<any>;
  count(): Promise<number>;
}
```

### 3. Authentication & SSO System (Internal)

#### Routes (Maximum 5 APIs per module):

**Auth Routes** (`/api/auth`):
1. POST `/login` - Login with email/password, generate SSO token
2. POST `/register` - Register new user (admin/superadmin only)
3. POST `/sso-verify` - Verify SSO token across modules
4. POST `/refresh` - Refresh SSO token
5. POST `/logout` - Invalidate SSO token

**User Routes** (`/api/users`):
1. GET `/` - List all users (with filters, search, pagination)
2. GET `/:id` - Get user by ID
3. PUT `/:id` - Update user
4. DELETE `/:id` - Soft delete user
5. GET `/profile` - Get current user profile

#### SSO Implementation Details:
- Generate JWT tokens with custom payload (userId, role, organizationId)
- Store active sessions in Session collection
- Token expiry: 24 hours (configurable)
- Refresh token mechanism for seamless experience
- Cross-module authentication using same token
- Middleware to verify token and attach user to request

### 4. Role-Based Access Control (RBAC)

**Permissions**:
- **SuperAdmin**: Full system access, manage organizations, all users
- **Admin**: Manage users within organization, access all modules, configure settings
- **User**: Access assigned modules, view/create own records

**Middleware Implementation**:
```typescript
const authorize = (...roles: string[]) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Access denied' });
    }
    next();
  };
};

// Usage: router.post('/users', authorize('superadmin', 'admin'), createUser);
```

### 5. Database Seeder

Create a comprehensive seeder system:

**Seeder Structure**:
```typescript
// seeders/index.ts
async function seedDatabase() {
  await connectDB();
  
  console.log('Seeding organizations...');
  await seedOrganizations();
  
  console.log('Seeding users...');
  await seedUsers();
  
  console.log('Seeding complete!');
  process.exit(0);
}
```

**Seed Data**:
- 1 SuperAdmin user (email: superadmin@system.com, password: SuperAdmin@123)
- 2-3 Organizations with different module access
- 3-5 Admin users across organizations
- 10-15 Regular users
- Sample data for testing QueryBuilder (filters, search, pagination)

**Run Command**: `npm run seed`

### 6. Frontend Architecture

#### Folder Structure:
```
frontend/
├── src/
│   ├── components/
│   │   ├── ui/ (shadcn components)
│   │   ├── layout/
│   │   │   ├── Sidebar.tsx
│   │   │   ├── Header.tsx
│   │   │   └── Layout.tsx
│   │   └── common/
│   │       ├── DataTable.tsx
│   │       ├── SearchFilter.tsx
│   │       └── RoleGuard.tsx
│   ├── pages/
│   │   ├── auth/
│   │   │   ├── Login.tsx
│   │   │   └── Register.tsx
│   │   ├── dashboard/
│   │   │   └── Dashboard.tsx
│   │   └── users/
│   │       ├── UserList.tsx
│   │       ├── UserForm.tsx
│   │       └── UserDetail.tsx
│   ├── services/
│   │   ├── api.service.ts
│   │   ├── auth.service.ts
│   │   └── user.service.ts
│   ├── store/ (Zustand or Redux)
│   │   ├── authStore.ts
│   │   └── userStore.ts
│   ├── hooks/
│   │   ├── useAuth.ts
│   │   └── useApi.ts
│   ├── types/
│   │   └── index.ts
│   ├── utils/
│   │   ├── axios.config.ts
│   │   └── constants.ts
│   ├── App.tsx
│   └── main.tsx
```

### 7. UI/UX Design (shadcn/ui)

**Theme**: Professional, modern, enterprise-grade
- Color Scheme: Neutral with blue accents (trust, professionalism)
- Use shadcn/ui components: Button, Card, Table, Form, Dialog, Select, Input, Badge, Tabs
- Responsive design (mobile-first approach)
- Dark mode support (optional)

**Key Pages**:
1. **Login Page**: Clean, centered form with SSO branding
2. **Dashboard**: Role-based widgets, quick stats, module cards
3. **User Management**: Data table with filters, search, sorting, pagination, CRUD operations
4. **Profile Page**: User details, change password, activity logs

**Components to Create**:
- Reusable DataTable with server-side pagination
- SearchFilter component with debounce
- RoleGuard wrapper for conditional rendering
- Breadcrumb navigation
- Toast notifications for success/error messages

### 8. Best Practices to Implement

**Backend**:
- ✅ TypeScript for type safety
- ✅ Environment variables (.env) for configuration
- ✅ Input validation using Joi or Zod
- ✅ Error handling middleware with proper status codes
- ✅ Logging (Winston or Pino)
- ✅ Rate limiting for API endpoints
- ✅ CORS configuration
- ✅ Helmet.js for security headers
- ✅ MongoDB indexing for performance
- ✅ Transaction support for critical operations
- ✅ API versioning (/api/v1)

**Frontend**:
- ✅ TypeScript for type safety
- ✅ Axios interceptors for auth tokens
- ✅ React Router for navigation
- ✅ Form validation (React Hook Form + Zod)
- ✅ Loading states and error boundaries
- ✅ Protected routes based on roles
- ✅ Token refresh mechanism
- ✅ Optimistic UI updates
- ✅ Code splitting and lazy loading

**Security**:
- ✅ Password hashing (bcrypt, 10 rounds)
- ✅ JWT secret in environment variables
- ✅ HTTP-only cookies for token storage (or secure localStorage)
- ✅ Input sanitization to prevent XSS
- ✅ SQL/NoSQL injection prevention
- ✅ CSRF protection
- ✅ Secure session management

### 9. Package.json Scripts

**Backend**:
```json
{
  "scripts": {
    "dev": "nodemon src/server.ts",
    "build": "tsc",
    "start": "node dist/server.js",
    "seed": "ts-node src/seeders/index.ts",
    "seed:undo": "ts-node src/seeders/undo.ts"
  }
}
```

**Frontend**:
```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  }
}
```

### 10. Additional Features

- **Audit Logs**: Track all CRUD operations with user and timestamp
- **Soft Delete**: Never permanently delete records
- **Global Search**: Search across multiple fields using QueryBuilder
- **Export Data**: Export user data to CSV/Excel (optional)
- **Email Notifications**: Integration point for future email service
- **API Documentation**: Swagger/OpenAPI documentation (optional)

## Deliverables

1. Fully functional MERN application with SSO
2. BaseController, BaseService, QueryBuilder implementation
3. Role-based access control (SuperAdmin, Admin, User)
4. Database seeder with sample data
5. Clean, modern UI using shadcn/ui
6. Proper folder structure and code organization
7. Environment configuration files (.env.example)
8. README with setup instructions

## Getting Started Commands

```bash
# Backend
cd backend
npm install
npm run seed
npm run dev

# Frontend
cd frontend
npm install
npm run dev
```

## Success Criteria

- User can login with seeded credentials
- SSO token works across different module routes
- SuperAdmin can manage all users and organizations
- Admin can manage users within their organization
- User can view their profile and access permitted modules
- QueryBuilder handles complex filtering, sorting, and pagination
- All CRUD operations work with proper validation and error handling
- UI is responsive and follows modern design patterns
- Code follows TypeScript best practices with proper types

---

**Note**: Prioritize clean code, reusability, and scalability. This foundation will support multiple business modules with minimal modifications.