export interface Sweet {
  id: string;
  name: string;
  description: string;
  price: number;
  category: SweetCategory;
  image: string;
  stock: number;
  isAvailable: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export type SweetCategory = 
  | 'chocolate'
  | 'candy'
  | 'gummy'
  | 'lollipop'
  | 'traditional'
  | 'seasonal';

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'user';
  createdAt: Date;
}

export interface CartItem {
  sweet: Sweet;
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'delivered';
  createdAt: Date;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
