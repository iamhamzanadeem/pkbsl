import { CreditCard, DollarSign, TrendingUp, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { mockPlatformSubscriptions } from '@/data/mockPlatformSubscriptions';
import { Progress } from '@/components/ui/progress';

export function PlatformSubscriptionsPage() {
  const totalRevenue = mockPlatformSubscriptions
    .filter(s => s.status === 'active')
    .reduce((sum, s) => sum + s.pricing.basePrice + (s.currentUsage.customers * s.pricing.pricePerCustomer), 0);

  const activeSubscriptions = mockPlatformSubscriptions.filter(s => s.status === 'active').length;

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'default' | 'secondary' | 'destructive'> = {
      active: 'default',
      trial: 'secondary',
      past_due: 'destructive',
      cancelled: 'destructive',
    };
    return <Badge variant={variants[status] || 'default'}>{status}</Badge>;
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-7xl space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Platform Subscriptions</h1>
          <p className="text-muted-foreground">Monitor and manage company subscriptions</p>
        </div>

        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total MRR</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${totalRevenue.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">+12% from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Subscriptions</CardTitle>
              <CreditCard className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{activeSubscriptions}</div>
              <p className="text-xs text-muted-foreground">
                {mockPlatformSubscriptions.length} total
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Trial Accounts</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {mockPlatformSubscriptions.filter(s => s.status === 'trial').length}
              </div>
              <p className="text-xs text-muted-foreground">Convert to paid</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Past Due</CardTitle>
              <AlertCircle className="h-4 w-4 text-destructive" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {mockPlatformSubscriptions.filter(s => s.status === 'past_due').length}
              </div>
              <p className="text-xs text-muted-foreground">Requires attention</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>All Subscriptions</CardTitle>
            <CardDescription>Detailed subscription information and billing</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Company</TableHead>
                    <TableHead>Plan</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Base Price</TableHead>
                    <TableHead>Usage</TableHead>
                    <TableHead>Total MRR</TableHead>
                    <TableHead>Next Billing</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {mockPlatformSubscriptions.map((sub) => {
                    const totalMRR = sub.pricing.basePrice + (sub.currentUsage.customers * sub.pricing.pricePerCustomer);
                    const usagePercent = (sub.currentUsage.customers / sub.limits.maxCustomers) * 100;

                    return (
                      <TableRow key={sub.id}>
                        <TableCell className="font-medium">{sub.platformCompanyName}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{sub.planName}</Badge>
                        </TableCell>
                        <TableCell>{getStatusBadge(sub.status)}</TableCell>
                        <TableCell>${sub.pricing.basePrice}</TableCell>
                        <TableCell>
                          <div className="space-y-1">
                            <div className="flex items-center justify-between text-sm">
                              <span>{sub.currentUsage.customers} / {sub.limits.maxCustomers} customers</span>
                            </div>
                            <Progress value={usagePercent} className="h-1" />
                          </div>
                        </TableCell>
                        <TableCell className="font-medium">${totalMRR.toLocaleString()}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {new Date(sub.billing.nextBillingDate).toLocaleDateString()}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
