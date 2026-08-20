import {
  UserProfile,
  Category,
  Income,
  Expense,
  Debt,
  DebtPayment,
  Budget,
  UserSettings,
  AuditLog
} from '../types';

export const DEFAULT_USER: UserProfile = {
  id: 'user_moliya_1',
  email: 'admin@moliyamaks.uz',
  username: 'admin',
  password: 'admin123',
  full_name: 'Moliya Maks Foydalanuvchisi',
  phone: '+998 90 123 45 67',
  role: 'bosh_admin',
  bio: 'Moliya Maks Shaxsiy Moliyaviy Boshqaruv Tizimi Foydalanuvchisi',
  currency: 'UZS',
  language: 'uz',
  timezone: 'Asia/Tashkent',
  last_login: new Date().toISOString(),
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString()
};

export const DEFAULT_SETTINGS: UserSettings = {
  user_id: DEFAULT_USER.id,
  currency: 'UZS',
  language: 'uz',
  timezone: 'Asia/Tashkent',
  default_period: 'this_month',
  notifications_enabled: true,
  budget_alert_threshold: 80,
  dark_mode: false,
  updated_at: new Date().toISOString()
};

export const DEFAULT_INCOME_CATEGORIES: Category[] = [
  {
    id: 'inc_cat_1',
    user_id: DEFAULT_USER.id,
    name: 'Oylik ish haqi',
    type: 'income',
    icon: 'Briefcase',
    color: '#10b981',
    is_default: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'inc_cat_2',
    user_id: DEFAULT_USER.id,
    name: 'Biznes va Savdo',
    type: 'income',
    icon: 'TrendingUp',
    color: '#059669',
    is_default: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'inc_cat_3',
    user_id: DEFAULT_USER.id,
    name: 'Freelance & Loyihalar',
    type: 'income',
    icon: 'Laptop',
    color: '#0284c7',
    is_default: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'inc_cat_4',
    user_id: DEFAULT_USER.id,
    name: 'Investitsiya & Dividend',
    type: 'income',
    icon: 'PieChart',
    color: '#8b5cf6',
    is_default: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'inc_cat_5',
    user_id: DEFAULT_USER.id,
    name: 'Boshqa daromadlar',
    type: 'income',
    icon: 'PlusCircle',
    color: '#64748b',
    is_default: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

export const DEFAULT_EXPENSE_CATEGORIES: Category[] = [
  {
    id: 'exp_cat_1',
    user_id: DEFAULT_USER.id,
    name: 'Oziq-ovqat va bozor',
    type: 'expense',
    icon: 'ShoppingCart',
    color: '#ef4444',
    is_default: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'exp_cat_2',
    user_id: DEFAULT_USER.id,
    name: 'Uy-joy & Kommunal',
    type: 'expense',
    icon: 'Home',
    color: '#f97316',
    is_default: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'exp_cat_3',
    user_id: DEFAULT_USER.id,
    name: 'Transport va yoqilg\'i',
    type: 'expense',
    icon: 'Car',
    color: '#f59e0b',
    is_default: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'exp_cat_4',
    user_id: DEFAULT_USER.id,
    name: 'Oila & Ta\'lim',
    type: 'expense',
    icon: 'GraduationCap',
    color: '#3b82f6',
    is_default: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'exp_cat_5',
    user_id: DEFAULT_USER.id,
    name: 'Sog\'liq va dori-darmon',
    type: 'expense',
    icon: 'HeartPulse',
    color: '#ec4899',
    is_default: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'exp_cat_6',
    user_id: DEFAULT_USER.id,
    name: 'Kiyim-kechak',
    type: 'expense',
    icon: 'Shirt',
    color: '#6366f1',
    is_default: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'exp_cat_7',
    user_id: DEFAULT_USER.id,
    name: 'Dam olish & Kafe',
    type: 'expense',
    icon: 'Coffee',
    color: '#14b8a6',
    is_default: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'exp_cat_8',
    user_id: DEFAULT_USER.id,
    name: 'Xayriya & Ehson',
    type: 'expense',
    icon: 'Heart',
    color: '#a855f7',
    is_default: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'exp_cat_9',
    user_id: DEFAULT_USER.id,
    name: 'Texnika va uskunalar',
    type: 'expense',
    icon: 'Smartphone',
    color: '#06b6d4',
    is_default: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: 'exp_cat_10',
    user_id: DEFAULT_USER.id,
    name: 'Kutilmagan xarajatlar',
    type: 'expense',
    icon: 'AlertCircle',
    color: '#94a3b8',
    is_default: true,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

// Clean 0-balance initial empty state for production
export const DEFAULT_INCOMES: Income[] = [];
export const DEFAULT_EXPENSES: Expense[] = [];
export const DEFAULT_DEBTS: Debt[] = [];
export const DEFAULT_DEBT_PAYMENTS: DebtPayment[] = [];
export const DEFAULT_BUDGETS: Budget[] = [];
export const DEFAULT_AUDIT_LOGS: AuditLog[] = [];
