export interface PaymentMethod {
  type: 'card' | 'bank_transfer' | 'invoice';
  last4?: string;
  brand?: string;
}

export interface PlatformSubscription {
  id: string;
  platformCompanyId: string;
  platformCompanyName: string;
  planId: string;
  planName: string;
  status: 'active' | 'past_due' | 'cancelled' | 'trial';
  pricing: {
    basePrice: number;
    pricePerCustomer: number;
    currency: string;
  };
  limits: {
    maxCustomers: number;
    maxUsers: number;
    maxShipments: number;
    features: string[];
  };
  billing: {
    nextBillingDate: string;
    billingCycle: 'monthly' | 'yearly';
    paymentMethod: PaymentMethod;
  };
  currentUsage: {
    customers: number;
    users: number;
    shipments: number;
  };
  createdAt: string;
  trialEndsAt?: string;
}
