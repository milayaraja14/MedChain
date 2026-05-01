export type Role = 'customer' | 'pharmacist' | 'admin' | 'regional_manager' | 'senior_leadership' | 'delivery_partner';

export interface User {
  userId: string;
  fullName: string;
  email: string;
  phone?: string;
  role: Role;
  address?: string;
  city?: string;
  createdAt: string;
}

export interface Medicine {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  brand: string;
  isPrescriptionRequired: boolean;
  genericName?: string;
  image?: string;
  stock: number;
}

export interface OrderItem {
  medicineId: string;
  name: string;
  price: number;
  quantity: number;
}

export type OrderStatus = 'pending' | 'pharmacist_review' | 'packed' | 'shipped' | 'delivered' | 'cancelled';

export interface Order {
  id: string;
  customerId: string;
  storeId: string;
  items: OrderItem[];
  totalAmount: number;
  status: OrderStatus;
  prescriptionUrl?: string;
  createdAt: string;
  updatedAt: string;
  otp?: string;
}

export interface Store {
  id: string;
  name: string;
  city: string;
  address: string;
  contact: string;
  licenseNumber: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
