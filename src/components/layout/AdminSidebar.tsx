import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { 
  LayoutDashboard, 
  Users, 
  Building2, 
  Settings, 
  Shield, 
  Truck, 
  FileText, 
  Database,
  LogOut,
  Crown,
  Flag,
  DollarSign,
  TrendingUp,
  GraduationCap
} from 'lucide-react';

export function AdminSidebar() {
  const { logout, user } = useAuth();
  const location = useLocation();

  const menuGroups = [
    {
      label: 'Business Intelligence',
      items: [
        {
          title: 'Dashboard',
          url: '/admin/dashboard',
          icon: LayoutDashboard,
        },
        {
          title: 'Analytics',
          url: '/admin/analytics',
          icon: TrendingUp,
        },
      ]
    },
    {
      label: 'Customer Lifecycle',
      items: [
        {
          title: 'Prospects',
          url: '/admin/prospects',
          icon: Users,
        },
        {
          title: 'Companies',
          url: '/admin/companies',
          icon: Building2,
        },
        {
          title: 'Licenses',
          url: '/admin/licenses',
          icon: Crown,
        },
        {
          title: 'Billing',
          url: '/admin/billing',
          icon: DollarSign,
        },
        {
          title: 'Onboarding',
          url: '/admin/onboarding',
          icon: GraduationCap,
        },
      ]
    },
    {
      label: 'Platform Management',
      items: [
        {
          title: 'Features',
          url: '/admin/features',
          icon: Flag,
        },
        {
          title: 'Pricing Plans',
          url: '/admin/pricing',
          icon: DollarSign,
        },
        {
          title: 'System Settings',
          url: '/admin/settings',
          icon: Settings,
        },
      ]
    },
    {
      label: 'Operations',
      items: [
        {
          title: 'Shipments',
          url: '/admin/shipments',
          icon: Truck,
        },
        {
          title: 'HSE Monitoring',
          url: '/admin/hse',
          icon: Shield,
        },
        {
          title: 'Invoices',
          url: '/admin/invoices',
          icon: FileText,
        },
        {
          title: 'Data Management',
          url: '/admin/data',
          icon: Database,
        },
      ]
    }
  ];

  const isActive = (path: string) => location.pathname === path;

  const getNavCls = ({ isActive }: { isActive: boolean }) =>
    isActive 
      ? 'bg-sidebar-accent text-sidebar-accent-foreground font-medium' 
      : 'hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground';

  return (
    <Sidebar className="border-r border-sidebar-border bg-sidebar">
      <SidebarHeader className="border-b border-sidebar-border">
        <div className="flex items-center gap-3 px-3 py-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <Crown className="h-6 w-6 text-primary-foreground" />
          </div>
          <div className="flex flex-col">
            <h2 className="text-sm font-semibold text-sidebar-foreground">
              PKBSL Admin
            </h2>
            <p className="text-xs text-sidebar-foreground/60">
              System Administration
            </p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        {menuGroups.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <NavLink 
                        to={item.url} 
                        className={({ isActive }) => getNavCls({ isActive })}
                      >
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border">
        <div className="p-3">
          <div className="mb-3 text-xs text-sidebar-foreground/60">
            Welcome, {user?.name}
          </div>
          <Button
            onClick={logout}
            variant="outline"
            size="sm"
            className="w-full"
          >
            <LogOut className="h-4 w-4" />
            <span className="ml-2">Sign Out</span>
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}