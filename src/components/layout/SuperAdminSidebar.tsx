import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import {
  LayoutDashboard,
  Building2,
  CreditCard,
  TrendingUp,
  Package,
  DollarSign,
  Settings,
  LifeBuoy,
  Activity,
  FileText,
  LogOut,
  Blocks,
  ChevronDown,
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from '@/components/ui/sidebar';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Button } from '@/components/ui/button';

export function SuperAdminSidebar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const { open } = useSidebar();

  const menuGroups = [
    {
      label: 'Dashboard',
      items: [
        { title: 'Overview', url: '/super-admin/dashboard', icon: LayoutDashboard },
        { title: 'Global Analytics', url: '/super-admin/analytics', icon: TrendingUp },
      ],
    },
    {
      label: 'Platform Management',
      items: [
        { title: 'Companies', url: '/super-admin/companies', icon: Building2 },
        { title: 'Subscriptions', url: '/super-admin/subscriptions', icon: CreditCard },
        { title: 'Revenue Dashboard', url: '/super-admin/revenue', icon: DollarSign },
      ],
    },
    {
      label: 'System Configuration',
      items: [
        { title: 'Platform Features', url: '/super-admin/features', icon: Blocks },
        { title: 'Pricing Plans', url: '/super-admin/pricing', icon: Package },
        { title: 'System Settings', url: '/super-admin/settings', icon: Settings },
      ],
    },
    {
      label: 'Support & Monitoring',
      items: [
        { title: 'Support Tickets', url: '/super-admin/support', icon: LifeBuoy },
        { title: 'System Health', url: '/super-admin/health', icon: Activity },
        { title: 'Audit Logs', url: '/super-admin/audit', icon: FileText },
      ],
    },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <Sidebar className="border-r border-border">
      <SidebarHeader className="border-b border-border p-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Building2 className="h-5 w-5 text-primary-foreground" />
          </div>
          {open && (
            <div className="flex flex-col">
              <span className="text-sm font-semibold">Super Admin</span>
              <span className="text-xs text-muted-foreground">Platform Control</span>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        {menuGroups.map((group) => (
          <Collapsible key={group.label} defaultOpen className="group/collapsible">
            <SidebarGroup>
              <SidebarGroupLabel asChild>
                <CollapsibleTrigger className="flex w-full items-center justify-between">
                  {group.label}
                  <ChevronDown className="ml-auto h-4 w-4 transition-transform group-data-[state=open]/collapsible:rotate-180" />
                </CollapsibleTrigger>
              </SidebarGroupLabel>
              <CollapsibleContent>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {group.items.map((item) => (
                      <SidebarMenuItem key={item.title}>
                        <SidebarMenuButton asChild isActive={isActive(item.url)}>
                          <NavLink to={item.url}>
                            <item.icon className="h-4 w-4" />
                            <span>{item.title}</span>
                          </NavLink>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </CollapsibleContent>
            </SidebarGroup>
          </Collapsible>
        ))}
      </SidebarContent>

      <SidebarFooter className="border-t border-border p-4">
        <div className="flex items-center justify-between gap-2">
          {open && (
            <div className="flex flex-col overflow-hidden">
              <span className="truncate text-sm font-medium">{user?.name}</span>
              <span className="truncate text-xs text-muted-foreground">{user?.email}</span>
            </div>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={logout}
            className="shrink-0"
            title="Logout"
          >
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
