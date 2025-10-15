# D2i CRM Frontend

Modern React frontend with TypeScript, Vite, and shadcn/ui.

## 🚀 Features

- **React 18**: Latest React features
- **TypeScript**: Full type safety
- **Vite**: Lightning-fast development
- **shadcn/ui**: Beautiful UI components
- **Tailwind CSS**: Utility-first styling
- **Zustand**: Simple state management
- **React Router**: Client-side routing
- **Axios**: HTTP client with interceptors

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── ui/              # shadcn components
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── card.tsx
│   │   │   ├── table.tsx
│   │   │   ├── badge.tsx
│   │   │   └── label.tsx
│   │   ├── layout/          # Layout components
│   │   │   ├── Header.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── Layout.tsx
│   │   └── common/          # Shared components
│   │       ├── DataTable.tsx
│   │       ├── SearchFilter.tsx
│   │       ├── RoleGuard.tsx
│   │       └── ProtectedRoute.tsx
│   ├── pages/
│   │   ├── auth/
│   │   │   └── Login.tsx
│   │   ├── dashboard/
│   │   │   └── Dashboard.tsx
│   │   └── users/
│   │       ├── UserList.tsx
│   │       └── Profile.tsx
│   ├── services/
│   │   ├── api.service.ts    # Base API service
│   │   ├── auth.service.ts   # Auth API calls
│   │   └── user.service.ts   # User API calls
│   ├── store/
│   │   └── authStore.ts      # Auth state
│   ├── hooks/
│   │   └── useAuth.ts        # Auth hook
│   ├── types/
│   │   └── index.ts          # TypeScript types
│   ├── utils/
│   │   ├── axios.config.ts   # Axios setup
│   │   ├── constants.ts      # Constants
│   │   └── cn.ts            # Class name utility
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # Entry point
│   └── index.css            # Global styles
├── public/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.js
└── postcss.config.js
```

## 🛠️ Installation

```bash
# Install dependencies
npm install

# Create .env file
echo "VITE_API_BASE_URL=http://localhost:5000/api/v1" > .env
```

## 🏃 Running the Application

```bash
# Development
npm run dev

# Build
npm run build

# Preview production build
npm run preview

# Lint
npm run lint
```

## 🎨 UI Components

### shadcn/ui Components
- **Button**: Multiple variants (default, outline, ghost, etc.)
- **Input**: Form inputs with validation
- **Card**: Content containers
- **Table**: Data tables
- **Badge**: Status indicators
- **Label**: Form labels

### Custom Components
- **DataTable**: Reusable table with pagination
- **SearchFilter**: Debounced search input
- **RoleGuard**: Conditional rendering based on roles
- **ProtectedRoute**: Route protection
- **Header**: App header with user info
- **Sidebar**: Navigation sidebar
- **Layout**: Main layout wrapper

## 🔐 Authentication

### Login Flow
1. User enters credentials
2. API call to `/api/v1/auth/login`
3. Store tokens in localStorage
4. Redirect to dashboard

### Token Management
- Access token in localStorage
- Automatic refresh on 401 errors
- Logout clears all tokens

### Protected Routes
```tsx
<ProtectedRoute roles={['admin', 'superadmin']}>
  <AdminPage />
</ProtectedRoute>
```

## 📊 State Management

Using Zustand for auth state:

```typescript
const { user, isAuthenticated, setAuth, clearAuth } = useAuthStore();
```

Features:
- Persistent state (localStorage)
- Simple API
- TypeScript support
- No boilerplate

## 🎯 Key Features

### DataTable Component
- Pagination
- Sorting
- Search
- Custom column rendering
- Loading states

### SearchFilter Component
- Debounced search (500ms)
- Clear search
- Custom placeholder

### RoleGuard Component
- Conditional rendering
- Multiple roles support
- Fallback content

## 🌐 API Integration

### Axios Instance
Configured with:
- Base URL from env
- Auth token interceptor
- Token refresh on 401
- Error handling

### Services
- **api.service.ts**: Base CRUD operations
- **auth.service.ts**: Authentication
- **user.service.ts**: User management

Example:
```typescript
const users = await userService.getUsers({
  page: 1,
  limit: 10,
  search: 'john',
});
```

## 🎨 Styling

### Tailwind CSS
Utility-first CSS framework with custom theme:
- Custom colors
- Design tokens
- Responsive breakpoints
- Dark mode support (ready)

### Color Palette
- Primary: Blue (#3B82F6)
- Secondary: Gray
- Destructive: Red
- Muted: Light gray
- Accent: Light blue

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints:
  - sm: 640px
  - md: 768px
  - lg: 1024px
  - xl: 1280px
  - 2xl: 1536px

## 🔧 Environment Variables

```env
VITE_API_BASE_URL=http://localhost:5000/api/v1
```

## 📦 Dependencies

### Production
- react - UI library
- react-dom - React DOM renderer
- react-router-dom - Routing
- axios - HTTP client
- zustand - State management
- lucide-react - Icons
- tailwindcss - Styling
- sonner - Toast notifications
- date-fns - Date formatting

### Development
- vite - Build tool
- typescript - Type checking
- @vitejs/plugin-react - React plugin
- tailwindcss - CSS framework
- autoprefixer - CSS vendor prefixes

## 🚀 Build & Deploy

### Build for Production
```bash
npm run build
```

Output in `dist/` directory.

### Preview Production Build
```bash
npm run preview
```

### Deploy
Deploy the `dist/` directory to:
- Vercel
- Netlify
- AWS S3
- Any static hosting

## 🎯 Pages

### Login
- Email/password form
- Demo credentials display
- Error handling
- Loading states

### Dashboard
- Welcome message
- Stats cards
- Recent activity
- Quick actions
- Role-based widgets

### User List
- Searchable table
- Pagination
- Edit/delete actions
- Role filtering
- Admin/SuperAdmin only

### Profile
- User information
- Account status
- Role display
- Department info

## 🛡️ Security

- XSS prevention
- CSRF protection
- Secure token storage
- Input validation
- Role-based access

## 📈 Performance

- Code splitting
- Lazy loading (ready)
- Optimized builds
- Tree shaking
- Asset optimization

## 🧪 Testing

Test with different user roles:
- SuperAdmin: Full access
- Admin: Organization management
- User: Limited access

## 📱 Progressive Web App

Ready for PWA conversion:
- Service worker support
- Manifest file
- Offline capability (can be added)

## 📄 License

MIT

