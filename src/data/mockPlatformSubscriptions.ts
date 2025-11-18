import { PlatformSubscription } from '@/types/platformSubscription';

export const mockPlatformSubscriptions: PlatformSubscription[] = [
  {
    id: 'sub-1',
    platformCompanyId: 'pc-1',
    platformCompanyName: 'PKBSL',
    planId: 'enterprise',
    planName: 'Enterprise Plan',
    status: 'active',
    pricing: {
      basePrice: 999,
      pricePerCustomer: 49,
      currency: 'USD',
    },
    limits: {
      maxCustomers: 100,
      maxUsers: 500,
      maxShipments: 10000,
      features: ['dashboard', 'shipments', 'hse', 'analytics', 'api', 'white-label'],
    },
    billing: {
      nextBillingDate: '2025-01-15T00:00:00Z',
      billingCycle: 'monthly',
      paymentMethod: {
        type: 'card',
        last4: '4242',
        brand: 'Visa',
      },
    },
    currentUsage: {
      customers: 12,
      users: 89,
      shipments: 3456,
    },
    createdAt: '2024-01-15T00:00:00Z',
  },
  {
    id: 'sub-2',
    platformCompanyId: 'pc-2',
    platformCompanyName: 'ABC Logistics',
    planId: 'growth',
    planName: 'Growth Plan',
    status: 'active',
    pricing: {
      basePrice: 499,
      pricePerCustomer: 29,
      currency: 'USD',
    },
    limits: {
      maxCustomers: 50,
      maxUsers: 200,
      maxShipments: 5000,
      features: ['dashboard', 'shipments', 'hse', 'analytics'],
    },
    billing: {
      nextBillingDate: '2025-01-20T00:00:00Z',
      billingCycle: 'monthly',
      paymentMethod: {
        type: 'card',
        last4: '5555',
        brand: 'Mastercard',
      },
    },
    currentUsage: {
      customers: 8,
      users: 45,
      shipments: 1234,
    },
    createdAt: '2024-03-20T00:00:00Z',
  },
  {
    id: 'sub-3',
    platformCompanyId: 'pc-3',
    platformCompanyName: 'Express Freight Co',
    planId: 'starter',
    planName: 'Starter Plan',
    status: 'trial',
    pricing: {
      basePrice: 199,
      pricePerCustomer: 15,
      currency: 'USD',
    },
    limits: {
      maxCustomers: 20,
      maxUsers: 50,
      maxShipments: 1000,
      features: ['dashboard', 'shipments'],
    },
    billing: {
      nextBillingDate: '2025-01-01T00:00:00Z',
      billingCycle: 'monthly',
      paymentMethod: {
        type: 'card',
        last4: '1234',
        brand: 'Visa',
      },
    },
    currentUsage: {
      customers: 3,
      users: 12,
      shipments: 156,
    },
    createdAt: '2024-10-01T00:00:00Z',
    trialEndsAt: '2024-12-31T00:00:00Z',
  },
  {
    id: 'sub-4',
    platformCompanyId: 'pc-4',
    platformCompanyName: 'Global Shipping Ltd',
    planId: 'growth',
    planName: 'Growth Plan',
    status: 'past_due',
    pricing: {
      basePrice: 499,
      pricePerCustomer: 29,
      currency: 'USD',
    },
    limits: {
      maxCustomers: 50,
      maxUsers: 200,
      maxShipments: 5000,
      features: ['dashboard', 'shipments', 'hse', 'analytics'],
    },
    billing: {
      nextBillingDate: '2024-12-10T00:00:00Z',
      billingCycle: 'monthly',
      paymentMethod: {
        type: 'card',
        last4: '9999',
        brand: 'Amex',
      },
    },
    currentUsage: {
      customers: 15,
      users: 78,
      shipments: 2890,
    },
    createdAt: '2024-02-10T00:00:00Z',
  },
];
