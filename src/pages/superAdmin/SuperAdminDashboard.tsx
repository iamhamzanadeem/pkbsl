import { Building2, Users, DollarSign, TrendingUp, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { mockPlatformCompanies } from '@/data/mockPlatformCompanies';
import { mockPlatformSubscriptions } from '@/data/mockPlatformSubscriptions';

export function SuperAdminDashboard() {
  const totalCompanies = mockPlatformCompanies.length;
  const activeCompanies = mockPlatformCompanies.filter(c => c.status === 'active').length;
  const totalCustomers = mockPlatformCompanies.reduce((sum, c) => sum + c.currentCustomers, 0);
  const totalRevenue = mockPlatformSubscriptions
    .filter(s => s.status === 'active')
    .reduce((sum, s) => sum + s.pricing.basePrice + (s.currentUsage.customers * s.pricing.pricePerCustomer), 0);

  const kpis = [
    {
      title: 'Platform Companies',
      value: totalCompanies,
      change: '+2 this month',
      icon: Building2,
      color: 'text-blue-500',
    },
    {
      title: 'Total Customers',
      value: totalCustomers,
      change: '+12 this month',
      icon: Users,
      color: 'text-green-500',
    },
    {
      title: 'Monthly Revenue',
      value: `$${totalRevenue.toLocaleString()}`,
      change: '+23% vs last month',
      icon: DollarSign,
      color: 'text-yellow-500',
    },
    {
      title: 'Active Companies',
      value: `${activeCompanies}/${totalCompanies}`,
      change: `${Math.round((activeCompanies / totalCompanies) * 100)}% active`,
      icon: TrendingUp,
      color: 'text-purple-500',
    },
  ];

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Super Admin Dashboard</h1>
          <p className="text-muted-foreground">Monitor and manage all platform companies</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {kpis.map((kpi) => (
            <Card key={kpi.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
                <kpi.icon className={`h-4 w-4 ${kpi.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{kpi.value}</div>
                <p className="text-xs text-muted-foreground">{kpi.change}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Platform Companies</CardTitle>
              <CardDescription>Recent company activity and status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockPlatformCompanies.slice(0, 4).map((company) => (
                  <div key={company.id} className="flex items-center justify-between">
                    <div className="space-y-1">
                      <p className="font-medium">{company.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {company.currentCustomers} / {company.maxCustomers} customers
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={company.status === 'active' ? 'default' : company.status === 'trial' ? 'secondary' : 'destructive'}>
                        {company.status}
                      </Badge>
                      <Progress
                        value={(company.currentCustomers / company.maxCustomers) * 100}
                        className="w-20"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>System Alerts</CardTitle>
              <CardDescription>Important notifications and warnings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    type: 'warning',
                    message: 'Global Shipping Ltd payment past due',
                    time: '2 hours ago',
                  },
                  {
                    type: 'info',
                    message: 'Express Freight Co trial ending in 7 days',
                    time: '5 hours ago',
                  },
                  {
                    type: 'success',
                    message: 'ABC Logistics upgraded to Growth plan',
                    time: '1 day ago',
                  },
                  {
                    type: 'info',
                    message: 'System maintenance scheduled for Dec 25',
                    time: '2 days ago',
                  },
                ].map((alert, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <AlertCircle
                      className={`mt-0.5 h-4 w-4 ${
                        alert.type === 'warning'
                          ? 'text-yellow-500'
                          : alert.type === 'success'
                          ? 'text-green-500'
                          : 'text-blue-500'
                      }`}
                    />
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium">{alert.message}</p>
                      <p className="text-xs text-muted-foreground">{alert.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
            <CardDescription>Monthly recurring revenue by plan type</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { plan: 'Enterprise', count: 1, revenue: 1587, color: 'bg-purple-500' },
                { plan: 'Growth', count: 2, revenue: 962, color: 'bg-blue-500' },
                { plan: 'Starter', count: 1, revenue: 244, color: 'bg-green-500' },
              ].map((item) => (
                <div key={item.plan} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{item.plan}</span>
                    <span className="text-muted-foreground">
                      {item.count} companies · ${item.revenue.toLocaleString()}/mo
                    </span>
                  </div>
                  <Progress value={(item.revenue / totalRevenue) * 100} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
