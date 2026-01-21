export enum View {
  LOGIN = 'LOGIN',
  DASHBOARD = 'DASHBOARD',
  KANBAN = 'KANBAN',
  KIOSK = 'KIOSK',
  ADMIN = 'ADMIN'
}

export enum OrderStatus {
  BACKLOG = 'BACKLOG',
  PICKING = 'PICKING', // Em Separação
  DONE = 'DONE',
  ISSUE = 'ISSUE'
}

export enum DeliveryType {
  DELIVERY = 'DELIVERY',
  PICKUP = 'PICKUP'
}

export interface Item {
  id: string;
  name: string;
  sku: string;
  quantity: number;
  location: string;
  stock: number;
  status: 'PENDING' | 'FOUND' | 'NOT_FOUND';
  imageUrl?: string; 
}

export interface Order {
  id: string;
  customerName: string;
  skuDisplay: string; // Main SKU for display
  brand: string;
  type: DeliveryType;
  status: OrderStatus;
  items: Item[];
  createdAt: string;
  slaLimit: string;
  separatorName?: string;
}

export interface User {
  id: string;
  name: string;
  role: string;
  avatar: string;
  accessLevel: 'SALES' | 'WAREHOUSE' | 'ADMIN';
}