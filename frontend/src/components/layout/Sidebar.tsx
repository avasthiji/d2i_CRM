import { Link, useLocation } from 'react-router-dom';
import { cn } from '../../utils/cn';
import { 
  LayoutDashboard, 
  Users, 
  Building2,
  FileText,
  CalendarDays,
  Wallet
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { ROLES } from '../../utils/constants';

interface NavItem {
  title: string;
  href: string;
  icon: any;
  roles?: string[];
}

const navItems: NavItem[] = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    title: 'Users',
    href: '/users',
    icon: Users,
    roles: [ROLES.SUPERADMIN, ROLES.ADMIN],
  },
  {
    title: 'Organizations',
    href: '/organizations',
    icon: Building2,
    roles: [ROLES.SUPERADMIN],
  },
  {
    title: 'Tenders',
    href: '/tenders',
    icon: FileText,
  },
  {
    title: 'Leave Management',
    href: '/leave',
    icon: CalendarDays,
  },
  {
    title: 'Reimbursement',
    href: '/reimbursement',
    icon: Wallet,
  },
];

export const Sidebar = () => {
  const location = useLocation();
  const { hasRole } = useAuth();

  const filteredNavItems = navItems.filter(
    (item) => !item.roles || hasRole(item.roles)
  );

  return (
    <aside className="w-64 border-r bg-white min-h-screen">
      <nav className="space-y-1 p-4">
        {filteredNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.href;

          return (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              )}
            >
              <Icon className="h-5 w-5" />
              {item.title}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};

