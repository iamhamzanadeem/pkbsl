import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LicenseCard } from '@/components/licensing/LicenseCard';
import { mockCompanies, mockLicenses } from '@/data/mockLicensing';
import { 
  Plus, 
  Search, 
  Crown,
  CheckCircle,
  Clock,
  AlertTriangle,
  XCircle
} from 'lucide-react';

export function LicensesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  
  const filteredLicenses = mockLicenses.filter(license => {
    const company = mockCompanies.find(c => c.id === license.companyId);
    const matchesSearch = company && 
      company.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesTab = 
      activeTab === 'all' ||
      (activeTab === 'active' && license.status === 'active') ||
      (activeTab === 'trial' && license.type === 'trial') ||
      (activeTab === 'expired' && license.status === 'expired');
    
    return matchesSearch && matchesTab;
  });

  const activeLicenses = mockLicenses.filter(l => l.status === 'active').length;
  const trialLicenses = mockLicenses.filter(l => l.type === 'trial').length;
  const expiredLicenses = mockLicenses.filter(l => l.status === 'expired').length;
  const suspendedLicenses = mockLicenses.filter(l => l.status === 'suspended').length;

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">License Management</h1>
          <p className="text-muted-foreground">
            Configure and manage customer licenses and feature access
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Create New License
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Licenses</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeLicenses}</div>
            <p className="text-xs text-muted-foreground">
              Currently active
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Trial Licenses</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{trialLicenses}</div>
            <p className="text-xs text-muted-foreground">
              In trial period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expiring Soon</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1</div>
            <p className="text-xs text-muted-foreground">
              Next 30 days
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue</CardTitle>
            <Crown className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$1,098</div>
            <p className="text-xs text-muted-foreground">
              Monthly recurring
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle>All Licenses</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search licenses..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8"
              />
            </div>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
            <TabsList>
              <TabsTrigger value="all">All ({mockLicenses.length})</TabsTrigger>
              <TabsTrigger value="active">Active ({activeLicenses})</TabsTrigger>
              <TabsTrigger value="trial">Trial ({trialLicenses})</TabsTrigger>
              <TabsTrigger value="expired">Expired ({expiredLicenses})</TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="space-y-4">
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredLicenses.map((license) => {
                  const company = mockCompanies.find(c => c.id === license.companyId);
                  if (!company) return null;
                  
                  return (
                    <LicenseCard
                      key={license.id}
                      license={license}
                      company={company}
                      onView={() => console.log('View license:', license.id)}
                      onEdit={() => console.log('Edit license:', license.id)}
                    />
                  );
                })}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}