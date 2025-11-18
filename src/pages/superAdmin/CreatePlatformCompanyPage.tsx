import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Building2, Palette, CreditCard, Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';

export function CreatePlatformCompanyPage() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState('basic');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Platform company created successfully!');
    navigate('/super-admin/companies');
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('/super-admin/companies')}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Create Platform Company</h1>
            <p className="text-muted-foreground">Set up a new company to use your platform</p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          <Tabs value={currentStep} onValueChange={setCurrentStep}>
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="basic">
                <Building2 className="mr-2 h-4 w-4" />
                Basic Info
              </TabsTrigger>
              <TabsTrigger value="branding">
                <Palette className="mr-2 h-4 w-4" />
                Branding
              </TabsTrigger>
              <TabsTrigger value="subscription">
                <CreditCard className="mr-2 h-4 w-4" />
                Subscription
              </TabsTrigger>
              <TabsTrigger value="features">
                <Package className="mr-2 h-4 w-4" />
                Features
              </TabsTrigger>
            </TabsList>

            <TabsContent value="basic" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Company Information</CardTitle>
                  <CardDescription>Basic details about the platform company</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Company Name</Label>
                    <Input id="name" placeholder="PKBSL" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subdomain">Subdomain</Label>
                    <div className="flex items-center gap-2">
                      <Input id="subdomain" placeholder="pkbsl" required />
                      <span className="text-sm text-muted-foreground">.yourplatform.com</span>
                    </div>
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="contactName">Contact Name</Label>
                      <Input id="contactName" placeholder="Muhammad Ahmed" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contactEmail">Contact Email</Label>
                      <Input id="contactEmail" type="email" placeholder="admin@pkbsl.com" required />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="branding" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Company Branding</CardTitle>
                  <CardDescription>Customize the look and feel</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="logo">Company Logo URL</Label>
                    <Input id="logo" placeholder="https://..." />
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="primaryColor">Primary Color (HSL)</Label>
                      <Input id="primaryColor" placeholder="221 83% 53%" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="secondaryColor">Secondary Color (HSL)</Label>
                      <Input id="secondaryColor" placeholder="45 93% 47%" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Allow Custom Domain</Label>
                      <p className="text-sm text-muted-foreground">Enable custom domain mapping</p>
                    </div>
                    <Switch />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="subscription" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Subscription Plan</CardTitle>
                  <CardDescription>Select pricing and limits</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="plan">Plan Type</Label>
                    <Select defaultValue="starter">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="starter">Starter - $199/mo</SelectItem>
                        <SelectItem value="growth">Growth - $499/mo</SelectItem>
                        <SelectItem value="enterprise">Enterprise - $999/mo</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="maxCustomers">Max Customers</Label>
                    <Input id="maxCustomers" type="number" defaultValue="20" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="billingCycle">Billing Cycle</Label>
                    <Select defaultValue="monthly">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="monthly">Monthly</SelectItem>
                        <SelectItem value="yearly">Yearly (Save 20%)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Start with Trial</Label>
                      <p className="text-sm text-muted-foreground">14-day free trial</p>
                    </div>
                    <Switch defaultChecked />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="features" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Feature Access</CardTitle>
                  <CardDescription>Enable features for this company</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { id: 'dashboard', name: 'Dashboard', category: 'Core' },
                    { id: 'shipments', name: 'Shipment Tracking', category: 'Core' },
                    { id: 'hse', name: 'HSE Management', category: 'Premium' },
                    { id: 'analytics', name: 'Advanced Analytics', category: 'Enterprise' },
                    { id: 'api', name: 'API Access', category: 'Premium' },
                    { id: 'white-label', name: 'White Labeling', category: 'Enterprise' },
                  ].map((feature) => (
                    <div key={feature.id} className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>{feature.name}</Label>
                        <p className="text-sm text-muted-foreground">{feature.category}</p>
                      </div>
                      <Switch defaultChecked={feature.category === 'Core'} />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <div className="mt-6 flex justify-end gap-4">
            <Button type="button" variant="outline" onClick={() => navigate('/super-admin/companies')}>
              Cancel
            </Button>
            <Button type="submit">Create Company</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
