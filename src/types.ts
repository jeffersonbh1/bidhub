export type UserRole = 'admin' | 'buyer' | 'supplier';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  status: 'active' | 'inactive';
}

export interface Company {
  id: string;
  name: string;
  cnpj: string;
  address: string;
  city: string;
  uf: string;
  email: string;
  segments: string[];
  status: 'active' | 'inactive';
}

export interface Product {
  id: string;
  name: string;
  description: string;
  unit: string;
  category: string;
  buyerId: string;
}

export interface DashboardStats {
  activeQuotes: number;
  totalSavings: string;
  suppliersCount: number;
  recentQuotes: {
    id: string;
    title: string;
    status: string;
    date: string;
  }[];
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: 'active' | 'inactive';
  companyId: string;
}
