export interface CompanyBranding {
  logo?: string;
  primaryColor: string;
  secondaryColor: string;
  favicon?: string;
  customDomain?: string;
  emailTemplates?: {
    headerColor: string;
    footerText: string;
  };
}

export interface PlatformFeature {
  id: string;
  name: string;
  category: 'core' | 'premium' | 'enterprise';
  enabledForCompany: boolean;
  canCompanyToggle: boolean;
}

export interface PlatformCompanySettings {
  allowCustomBranding: boolean;
  allowSubdomains: boolean;
  maxApiCalls: number;
  dataRetentionDays: number;
}

export interface PlatformCompany {
  id: string;
  name: string;
  subdomain: string;
  branding: CompanyBranding;
  subscription: {
    planId: string;
    status: 'active' | 'past_due' | 'cancelled' | 'trial';
  };
  features: PlatformFeature[];
  status: 'active' | 'suspended' | 'trial' | 'cancelled';
  settings: PlatformCompanySettings;
  createdAt: string;
  maxCustomers: number;
  currentCustomers: number;
  contactEmail: string;
  contactName: string;
}
