import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockAnalytics, mockCompanies, mockLicenses } from '@/data/mockLicensing';
import { 
  TrendingUp,
  DollarSign,
  Users,
  Building2,
  ArrowUpRight,
  ArrowDownRight,
  Target,
  Clock,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';

export function AnalyticsPage() {
  const analytics = mockAnalytics;

  return (
    <div className="space-y-6 p-6">
      <div>
        <h1 className="text-3xl font-bold">Business Analytics</h1>
        <p className="text-muted-foreground">
          Comprehensive insights into business performance and growth metrics
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${analytics.monthlyRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <ArrowUpRight className="h-3 w-3 text-green-600" />
              +12.5% from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Customers</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analytics.activeSubscriptions}</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <ArrowUpRight className="h-3 w-3 text-green-600" />
              +1 this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{(analytics.conversionRate * 100).toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <ArrowUpRight className="h-3 w-3 text-green-600" />
              +5% improvement
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Churn Rate</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{(analytics.churnRate * 100).toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <ArrowDownRight className="h-3 w-3 text-red-600" />
              Industry avg: 7%
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Analytics */}
      <Tabs defaultValue="revenue" className="space-y-4">
        <TabsList>
          <TabsTrigger value="revenue">Revenue Analytics</TabsTrigger>
          <TabsTrigger value="customers">Customer Analytics</TabsTrigger>
          <TabsTrigger value="features">Feature Usage</TabsTrigger>
          <TabsTrigger value="growth">Growth Metrics</TabsTrigger>
        </TabsList>

        <TabsContent value="revenue" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Revenue by Plan</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analytics.revenueByPlan.map((plan) => (
                    <div key={plan.planId} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{plan.planName}</p>
                        <p className="text-sm text-muted-foreground">{plan.customerCount} customers</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">${plan.revenue}</p>
                        <p className="text-sm text-muted-foreground">monthly</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Key Revenue Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Average Revenue Per User</p>
                      <p className="text-sm text-muted-foreground">Monthly ARPU</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">${analytics.averageRevenuePerUser}</p>
                      <Badge className="bg-green-100 text-green-800">
                        Healthy
                      </Badge>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Customer Lifetime Value</p>
                      <p className="text-sm text-muted-foreground">Estimated CLV</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">$6,588</p>
                      <Badge className="bg-blue-100 text-blue-800">
                        Growing
                      </Badge>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Payback Period</p>
                      <p className="text-sm text-muted-foreground">Avg. months to profitability</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">3.2 months</p>
                      <Badge className="bg-green-100 text-green-800">
                        Excellent
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="customers" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Customer Segmentation</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Enterprise</p>
                      <p className="text-sm text-muted-foreground">Large companies</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">1</p>
                      <p className="text-sm text-muted-foreground">25% of total</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Professional</p>
                      <p className="text-sm text-muted-foreground">Mid-size companies</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">1</p>
                      <p className="text-sm text-muted-foreground">25% of total</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Trial</p>
                      <p className="text-sm text-muted-foreground">Evaluating customers</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">1</p>
                      <p className="text-sm text-muted-foreground">25% of total</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Prospects</p>
                      <p className="text-sm text-muted-foreground">Potential customers</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">1</p>
                      <p className="text-sm text-muted-foreground">25% of total</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Customer Health Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockCompanies.filter(c => c.status === 'active' || c.status === 'trial').map((company) => {
                    const healthScore = Math.floor(Math.random() * 30) + 70; // Mock health score 70-100
                    const getHealthColor = (score: number) => {
                      if (score >= 85) return 'bg-green-100 text-green-800';
                      if (score >= 70) return 'bg-yellow-100 text-yellow-800';
                      return 'bg-red-100 text-red-800';
                    };

                    return (
                      <div key={company.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div>
                          <p className="font-medium">{company.name}</p>
                          <p className="text-sm text-muted-foreground">{company.status}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold">{healthScore}/100</p>
                          <Badge variant="outline" className={getHealthColor(healthScore)}>
                            {healthScore >= 85 ? 'Healthy' : healthScore >= 70 ? 'At Risk' : 'Critical'}
                          </Badge>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="features" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Feature Adoption</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analytics.topFeatures.map((feature) => {
                  const adoptionRate = (feature.companyCount / analytics.totalCompanies) * 100;
                  
                  return (
                    <div key={feature.featureId} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{feature.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {feature.usageCount.toLocaleString()} total uses
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">{adoptionRate.toFixed(0)}%</p>
                        <p className="text-sm text-muted-foreground">
                          {feature.companyCount} companies
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="growth" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Customer Growth Trend</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analytics.customerGrowth.slice(-6).map((metric) => (
                    <div key={metric.month} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">
                          {new Date(metric.month).toLocaleDateString('en-US', { 
                            month: 'long', 
                            year: 'numeric' 
                          })}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          +{metric.newCustomers} new, -{metric.churnedCustomers} churned
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">{metric.totalCustomers} customers</p>
                        <p className="text-sm text-muted-foreground">${metric.revenue} revenue</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Growth Predictions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Next Month Forecast</p>
                      <p className="text-sm text-muted-foreground">February 2024</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">$1,398</p>
                      <Badge className="bg-blue-100 text-blue-800">
                        +27% growth
                      </Badge>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Q1 2024 Target</p>
                      <p className="text-sm text-muted-foreground">Quarterly goal</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">$4,500</p>
                      <Badge className="bg-green-100 text-green-800">
                        On track
                      </Badge>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">Annual Run Rate</p>
                      <p className="text-sm text-muted-foreground">Based on current growth</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">$15,000</p>
                      <Badge className="bg-purple-100 text-purple-800">
                        Projected
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}