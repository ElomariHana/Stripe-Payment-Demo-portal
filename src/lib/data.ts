// ── Dummy Data ────────────────────────────────────────────────────────────────

export const currentUser = {
  name: 'Alex Chen',
  email: 'alex@payflow.dev',
  avatar: 'https://api.dicebear.com/9.x/avataaars/svg?seed=alex',
  plan: 'Pro',
  joinedAt: '2024-01-15',
};

export const statsData = {
  revenue: {
    value: 48_295,
    change: +12.4,
    period: 'vs last month',
    sparkline: [22000, 28000, 25000, 35000, 30000, 42000, 48295],
  },
  subscriptions: {
    value: 1_842,
    change: +8.1,
    period: 'vs last month',
    sparkline: [1200, 1350, 1400, 1500, 1600, 1740, 1842],
  },
  failedPayments: {
    value: 38,
    change: -15.2,
    period: 'vs last month',
    sparkline: [60, 55, 48, 52, 45, 42, 38],
  },
  avgRevenue: {
    value: 26.22,
    change: +4.1,
    period: 'per subscriber',
    sparkline: [22, 23, 24, 23.5, 25, 25.8, 26.22],
  },
};

export const revenueChartData = [
  { month: 'Oct', revenue: 22400, subscriptions: 980, refunds: 1200 },
  { month: 'Nov', revenue: 28100, subscriptions: 1120, refunds: 950 },
  { month: 'Dec', revenue: 35800, subscriptions: 1340, refunds: 1800 },
  { month: 'Jan', revenue: 29600, subscriptions: 1280, refunds: 1100 },
  { month: 'Feb', revenue: 38200, subscriptions: 1500, refunds: 1400 },
  { month: 'Mar', revenue: 42100, subscriptions: 1680, refunds: 1650 },
  { month: 'Apr', revenue: 48295, subscriptions: 1842, refunds: 1900 },
];

export const transactions = [
  { id: 'txn_001', customer: 'Olivia Turner', email: 'olivia@example.com', amount: 149.00, status: 'completed', method: 'visa', date: '2025-04-04', description: 'Pro Plan — Annual' },
  { id: 'txn_002', customer: 'Marcus Wei',   email: 'marcus@techco.io',   amount: 29.00,  status: 'completed', method: 'paypal', date: '2025-04-04', description: 'Starter Plan — Monthly' },
  { id: 'txn_003', customer: 'Priya Nair',   email: 'priya@studio.in',   amount: 299.00, status: 'completed', method: 'mastercard', date: '2025-04-03', description: 'Lifetime License' },
  { id: 'txn_004', customer: 'James Holloway', email: 'j.h@devops.net', amount: 49.00,  status: 'failed',    method: 'visa', date: '2025-04-03', description: 'Business Plan — Monthly' },
  { id: 'txn_005', customer: 'Sofia Reyes',  email: 'sofia@design.mx',   amount: 79.00,  status: 'pending',   method: 'paypal', date: '2025-04-02', description: 'Pro Plan — Monthly' },
  { id: 'txn_006', customer: 'Daniel Park',  email: 'dan@koreapps.kr',   amount: 149.00, status: 'completed', method: 'visa', date: '2025-04-02', description: 'Pro Plan — Annual' },
  { id: 'txn_007', customer: 'Emma Larsson', email: 'emma@nordic.se',    amount: 29.00,  status: 'refunded',  method: 'mastercard', date: '2025-04-01', description: 'Starter Plan — Monthly' },
  { id: 'txn_008', customer: 'Liam O\'Brien', email: 'liam@irl.dev',     amount: 799.00, status: 'completed', method: 'stripe', date: '2025-04-01', description: 'Enterprise — Annual' },
  { id: 'txn_009', customer: 'Yuki Tanaka',  email: 'yuki@jp.studio',    amount: 79.00,  status: 'completed', method: 'visa', date: '2025-03-31', description: 'Pro Plan — Monthly' },
  { id: 'txn_010', customer: 'Amara Diallo', email: 'amara@afric.io',    amount: 49.00,  status: 'failed',    method: 'paypal', date: '2025-03-31', description: 'Business Plan — Monthly' },
  { id: 'txn_011', customer: 'Raj Patel',    email: 'raj@startups.in',   amount: 299.00, status: 'completed', method: 'visa', date: '2025-03-30', description: 'Lifetime License' },
  { id: 'txn_012', customer: 'Clara Muñoz',  email: 'clara@agencia.es',  amount: 79.00,  status: 'completed', method: 'mastercard', date: '2025-03-29', description: 'Pro Plan — Monthly' },
];

export const subscriptions = [
  { id: 'sub_001', customer: 'Acme Corp',      email: 'billing@acme.io',    plan: 'Enterprise', amount: 799, interval: 'year',  status: 'active',   nextBilling: '2026-04-01', seats: 25 },
  { id: 'sub_002', customer: 'Bright Labs',    email: 'pay@brightlabs.co', plan: 'Pro',        amount: 149, interval: 'year',  status: 'active',   nextBilling: '2026-01-15', seats: 5  },
  { id: 'sub_003', customer: 'Nomad Studio',   email: 'admin@nomad.gg',     plan: 'Pro',        amount: 79,  interval: 'month', status: 'active',   nextBilling: '2025-05-04', seats: 3  },
  { id: 'sub_004', customer: 'DevHive Inc',    email: 'ops@devhive.io',     plan: 'Business',   amount: 49,  interval: 'month', status: 'past_due', nextBilling: '2025-04-01', seats: 1  },
  { id: 'sub_005', customer: 'Pixel Perfect',  email: 'hello@pixel.co',     plan: 'Starter',    amount: 29,  interval: 'month', status: 'active',   nextBilling: '2025-05-10', seats: 1  },
  { id: 'sub_006', customer: 'CodeWave',       email: 'billing@codewave.dev', plan: 'Pro',      amount: 79,  interval: 'month', status: 'cancelled', nextBilling: '—',          seats: 2  },
  { id: 'sub_007', customer: 'Launchpad HQ',  email: 'finance@launchpad.co', plan: 'Enterprise', amount: 799, interval: 'year', status: 'active',  nextBilling: '2026-03-22', seats: 30 },
  { id: 'sub_008', customer: 'Solo Dev',       email: 'me@solodev.io',       plan: 'Starter',   amount: 29,  interval: 'month', status: 'active',   nextBilling: '2025-05-01', seats: 1  },
];

export const plans = [
  {
    id: 'starter',
    name: 'Starter',
    monthlyPrice: 29,
    annualPrice: 290,
    lifetimePrice: null,
    description: 'Perfect for indie developers',
    features: ['Up to 1,000 transactions/mo', '1 seat', 'Basic analytics', 'Email support', 'API access'],
    highlight: false,
  },
  {
    id: 'pro',
    name: 'Pro',
    monthlyPrice: 79,
    annualPrice: 790,
    lifetimePrice: null,
    description: 'For growing teams',
    features: ['Up to 10,000 transactions/mo', '5 seats', 'Advanced analytics', 'Priority support', 'Webhooks', 'Custom reports'],
    highlight: true,
    badge: 'Most Popular',
  },
  {
    id: 'business',
    name: 'Business',
    monthlyPrice: 149,
    annualPrice: 1490,
    lifetimePrice: null,
    description: 'For scaling businesses',
    features: ['Unlimited transactions', '20 seats', 'AI insights', 'Dedicated support', 'SLA guarantee', 'Audit logs'],
    highlight: false,
  },
  {
    id: 'lifetime',
    name: 'Lifetime',
    monthlyPrice: null,
    annualPrice: null,
    lifetimePrice: 599,
    description: 'Pay once, use forever',
    features: ['Everything in Business', 'Lifetime updates', 'Priority onboarding', 'Founding member badge', 'All future features'],
    highlight: false,
    badge: 'Best Value',
  },
];

export const paymentMethods = [
  { id: 'pm_01', type: 'visa',       last4: '4242', expiry: '12/27', isDefault: true },
  { id: 'pm_02', type: 'mastercard', last4: '5555', expiry: '08/26', isDefault: false },
];

export const invoices = [
  { id: 'inv_2025_04', date: '2025-04-01', amount: 79.00, status: 'paid',    period: 'Apr 2025' },
  { id: 'inv_2025_03', date: '2025-03-01', amount: 79.00, status: 'paid',    period: 'Mar 2025' },
  { id: 'inv_2025_02', date: '2025-02-01', amount: 79.00, status: 'paid',    period: 'Feb 2025' },
  { id: 'inv_2025_01', date: '2025-01-01', amount: 79.00, status: 'paid',    period: 'Jan 2025' },
  { id: 'inv_2024_12', date: '2024-12-01', amount: 79.00, status: 'paid',    period: 'Dec 2024' },
];

export const activityFeed = [
  { id: 1, type: 'payment',      message: 'New payment from Olivia Turner',  time: '2 min ago',  amount: '+$149' },
  { id: 2, type: 'subscription', message: 'Acme Corp upgraded to Enterprise', time: '18 min ago', amount: '+$799' },
  { id: 3, type: 'failed',       message: 'Payment failed for DevHive Inc',   time: '1 hr ago',   amount: '-$49'  },
  { id: 4, type: 'refund',       message: 'Refund issued to Emma Larsson',    time: '3 hr ago',   amount: '-$29'  },
  { id: 5, type: 'payment',      message: 'New payment from Daniel Park',     time: '5 hr ago',   amount: '+$149' },
];
