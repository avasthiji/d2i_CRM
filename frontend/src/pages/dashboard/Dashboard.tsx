import { useAuth } from '../../hooks/useAuth';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Users, Building2, FileText, Activity } from 'lucide-react';
import { RoleGuard } from '../../components/common/RoleGuard';
import { ROLES } from '../../utils/constants';

export const Dashboard = () => {
  const { user } = useAuth();

  const stats = [
    {
      title: 'Total Users',
      value: '1,234',
      icon: Users,
      description: '+12% from last month',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      roles: [ROLES.SUPERADMIN, ROLES.ADMIN],
    },
    {
      title: 'Organizations',
      value: '45',
      icon: Building2,
      description: '+3 new this month',
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      roles: [ROLES.SUPERADMIN],
    },
    {
      title: 'Active Tenders',
      value: '28',
      icon: FileText,
      description: '8 closing soon',
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      title: 'System Health',
      value: '99.9%',
      icon: Activity,
      description: 'All systems operational',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-100',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back, {user?.firstName} {user?.lastName}!
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          
          const content = (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          );

          if (stat.roles) {
            return (
              <RoleGuard key={stat.title} roles={stat.roles}>
                {content}
              </RoleGuard>
            );
          }

          return content;
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your recent actions in the system</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="h-2 w-2 rounded-full bg-blue-600" />
                <div className="flex-1">
                  <p className="text-sm font-medium">User created</p>
                  <p className="text-xs text-muted-foreground">2 hours ago</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="h-2 w-2 rounded-full bg-green-600" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Report generated</p>
                  <p className="text-xs text-muted-foreground">5 hours ago</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="h-2 w-2 rounded-full bg-purple-600" />
                <div className="flex-1">
                  <p className="text-sm font-medium">Settings updated</p>
                  <p className="text-xs text-muted-foreground">1 day ago</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Frequently used actions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <RoleGuard roles={[ROLES.SUPERADMIN, ROLES.ADMIN]}>
              <button className="w-full text-left p-3 rounded-lg hover:bg-accent transition-colors">
                <p className="text-sm font-medium">Create New User</p>
                <p className="text-xs text-muted-foreground">Add a new user to the system</p>
              </button>
            </RoleGuard>
            <button className="w-full text-left p-3 rounded-lg hover:bg-accent transition-colors">
              <p className="text-sm font-medium">View Reports</p>
              <p className="text-xs text-muted-foreground">Access system reports</p>
            </button>
            <button className="w-full text-left p-3 rounded-lg hover:bg-accent transition-colors">
              <p className="text-sm font-medium">Manage Profile</p>
              <p className="text-xs text-muted-foreground">Update your profile information</p>
            </button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

