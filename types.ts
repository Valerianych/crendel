
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'sweet' | 'savory' | 'bread' | 'drink';
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface OrderDetails {
  name: string;
  phone: string;
  type: 'delivery' | 'pickup';
  address?: string;
  payment: 'cash' | 'card';
}

export interface Order extends OrderDetails {
  id: string;
  items: CartItem[];
  total: number;
  createdAt: string;
  status: 'new' | 'preparing' | 'ready' | 'completed';
}
