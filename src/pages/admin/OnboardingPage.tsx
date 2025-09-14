import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockCompanies } from '@/data/mockLicensing';
import { 
  GraduationCap,
  CheckCircle,
  Clock,
  Users,
  Mail,
  FileText,
  Video,
  Settings,
  Send,
  Plus
} from 'lucide-react';

export function OnboardingPage() {
  const [activeTab, setActiveTab] = useState('active');

  // Mock onboarding data
  const mockOnboardingTasks = [
    {
      id: 'welcome-email',
      name: 'Welcome Email Sent',
      description: 'Initial welcome email with login credentials',
      completed: true,
      completedAt: '2024-01-15T08:00:00Z'
    },
    {
      id: 'system-setup',
      name: 'System Configuration',
      description: 'Basic system settings and preferences',
      completed: true,
      completedAt: '2024-01-15T09:30:00Z'
    },
    {
      id: 'training-scheduled',
      name: 'Training Session',
      description: 'Initial training session scheduled',
      completed: false,
      dueDate: '2024-01-20T10:00:00Z'
    },
    {
      id: 'data-import',
      name: 'Data Import',
      description: 'Import existing shipment data',
      completed: false,
      dueDate: '2024-01-22T14:00:00Z'
    },
    {
      id: 'user-setup',
      name: 'User Accounts',
      description: 'Create user accounts for team members',
      completed: false,
      dueDate: '2024-01-25T16:00:00Z'
    }
  ];

  const activeOnboardings = [
    {
      companyId: 'shell',
      startDate: '2024-01-15T00:00:00Z',
      progress: 80,
      tasks: mockOnboardingTasks,
      assignedTo: 'Sarah Johnson'
    },
    {
      companyId: 'unilever',
      startDate: '2024-01-20T00:00:00Z',
      progress: 40,
      tasks: mockOnboardingTasks.slice(0, 3),
      assignedTo: 'Mike Chen'
    }
  ];

  const completedOnboardings = [
    {
      companyId: 'siemens',
      startDate: '2024-02-01T00:00:00Z',
      completedDate: '2024-02-05T00:00:00Z',
      progress: 100,
      assignedTo: 'Sarah Johnson'
    }
  ];

  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Customer Onboarding</h1>
          <p className="text-muted-foreground">
            Guide new customers through their journey to successful adoption
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Start New Onboarding
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Onboardings</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeOnboardings.length}</div>
            <p className="text-xs text-muted-foreground">
              In progress
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedOnboardings.length}</div>
            <p className="text-xs text-muted-foreground">
              This month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Time</CardTitle>
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5 days</div>
            <p className="text-xs text-muted-foreground">
              To complete
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">95%</div>
            <p className="text-xs text-muted-foreground">
              Onboarding success
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Onboarding Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="active">Active ({activeOnboardings.length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({completedOnboardings.length})</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="resources">Resources</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-4">
          <div className="grid gap-6">
            {activeOnboardings.map((onboarding) => {
              const company = mockCompanies.find(c => c.id === onboarding.companyId);
              const completedTasks = onboarding.tasks.filter(t => t.completed).length;
              
              return (
                <Card key={onboarding.companyId}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          {company?.name}
                          <Badge variant="outline" className="text-blue-600">
                            In Progress
                          </Badge>
                        </CardTitle>
                        <p className="text-sm text-muted-foreground">
                          Started on {new Date(onboarding.startDate).toLocaleDateString()} • 
                          Assigned to {onboarding.assignedTo}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold">{onboarding.progress}%</div>
                        <p className="text-sm text-muted-foreground">Complete</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <Progress value={onboarding.progress} className="h-2" />
                      
                      <div className="grid gap-3">
                        {onboarding.tasks.map((task) => (
                          <div key={task.id} className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex items-center gap-3">
                              {task.completed ? (
                                <CheckCircle className="h-5 w-5 text-green-600" />
                              ) : (
                                <Clock className="h-5 w-5 text-yellow-600" />
                              )}
                              <div>
                                <p className="font-medium">{task.name}</p>
                                <p className="text-sm text-muted-foreground">{task.description}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              {task.completed ? (
                                <Badge className="bg-green-100 text-green-800">
                                  Completed
                                </Badge>
                              ) : (
                                <div>
                                  <p className="text-sm text-muted-foreground">
                                    Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'TBD'}
                                  </p>
                                  <Button variant="outline" size="sm" className="mt-1">
                                    Mark Complete
                                  </Button>
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center gap-2 pt-2">
                        <Button variant="outline" size="sm" className="gap-2">
                          <Mail className="h-4 w-4" />
                          Send Update
                        </Button>
                        <Button variant="outline" size="sm" className="gap-2">
                          <Video className="h-4 w-4" />
                          Schedule Call
                        </Button>
                        <Button variant="outline" size="sm" className="gap-2">
                          <Settings className="h-4 w-4" />
                          Manage
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          <div className="grid gap-4">
            {completedOnboardings.map((onboarding) => {
              const company = mockCompanies.find(c => c.id === onboarding.companyId);
              
              return (
                <Card key={onboarding.companyId}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center gap-2">
                          {company?.name}
                          <Badge className="bg-green-100 text-green-800">
                            Completed
                          </Badge>
                        </CardTitle>
                        <p className="text-sm text-muted-foreground">
                          Completed on {onboarding.completedDate ? new Date(onboarding.completedDate).toLocaleDateString() : 'N/A'} • 
                          Assigned to {onboarding.assignedTo}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-green-600">100%</div>
                        <p className="text-sm text-muted-foreground">Success</p>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="templates" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Standard Onboarding Template</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Default template for all new customers
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Welcome email & credentials
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    System configuration
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Training session
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Data import assistance
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    User account setup
                  </div>
                </div>
                <Button className="w-full mt-4" variant="outline">
                  Edit Template
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Enterprise Onboarding Template</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Extended template for enterprise customers
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    All standard items
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Custom integration setup
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Advanced training program
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Dedicated success manager
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    Custom reporting setup
                  </div>
                </div>
                <Button className="w-full mt-4" variant="outline">
                  Edit Template
                </Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="resources" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Documentation
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Button variant="ghost" className="w-full justify-start">
                    Getting Started Guide
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    Feature Overview
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    API Documentation
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    Best Practices
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Video className="h-5 w-5" />
                  Training Videos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Button variant="ghost" className="w-full justify-start">
                    Platform Overview
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    Shipment Management
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    Reporting & Analytics
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    Advanced Features
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mail className="h-5 w-5" />
                  Email Templates
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <Button variant="ghost" className="w-full justify-start">
                    Welcome Email
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    Training Invitation
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    Progress Update
                  </Button>
                  <Button variant="ghost" className="w-full justify-start">
                    Completion Certificate
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}