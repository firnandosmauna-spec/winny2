// POS Types

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description?: string;
  modifiers?: ProductModifier[];
}

export interface ProductModifier {
  id: string;
  name: string;
  price: number;
}

export interface OrderItem {
  id: string;
  product: Product;
  quantity: number;
  notes?: string;
  modifiers?: ProductModifier[];
  subtotal: number;
}

export interface Order {
  id: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  discount: number;
  discountType?: 'percentage' | 'fixed';
  total: number;
  status: 'active' | 'held' | 'completed' | 'cancelled';
  createdAt: Date;
  completedAt?: Date;
  paymentMethod?: PaymentMethod;
}

export type PaymentMethod = 'cash' | 'card' | 'e-wallet';

export interface User {
  id: string;
  name: string;
  pin: string;
  role: 'cashier' | 'manager' | 'admin';
  avatar?: string;
}

export interface Shift {
  id: string;
  userId: string;
  startTime: Date;
  endTime?: Date;
  startingCash: number;
  endingCash?: number;
  totalSales: number;
  totalTransactions: number;
}

export interface Category {
  id: string;
  name: string;
  icon?: string;
}

export interface Transaction {
  id: string;
  orderId: string;
  amount: number;
  paymentMethod: PaymentMethod;
  cashReceived?: number;
  change?: number;
  timestamp: Date;
}
