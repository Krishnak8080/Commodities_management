export type Role = 'MANAGER' | 'STORE_KEEPER';

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  avatar?: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  description: string;
  image: string;
  sku: string;
  status: 'in_stock' | 'low_stock' | 'out_of_stock';
  createdAt: string;
  updatedAt: string;
}

export interface DashboardStats {
  totalProducts: number;
  totalRevenue: number;
  lowStockAlerts: number;
  activeCategories: number;
  recentOrders: number;
  topProducts: { name: string; sales: number; revenue: number }[];
  categoryBreakdown: { category: string; count: number; percentage: number }[];
  revenueHistory: { month: string; revenue: number }[];
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginCredentials {
  email: string;
  password: string;
}
