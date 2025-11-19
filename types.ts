export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  costPrice: number;
  stock: number;
  reorderPoint: number;
  image: string;
  category?: string;
  unit?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface SalesData {
  day: string;
  sales: number;
}

export interface TopSellingProduct {
  id: string;
  name: string;
  sold: number;
  image: string;
}

export interface ActivityLog {
  id: string;
  type: 'sale' | 'customer' | 'stock';
  title: string;
  time: string;
  value?: string;
}

export interface ChatMessage {
    id: string;
    role: 'user' | 'model';
    text: string;
    timestamp: Date;
}