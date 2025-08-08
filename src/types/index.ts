export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  rating: number;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface HeaderProps {
  cart: CartItem[];
  favorites: number[];
  setCurrentPage: (page: 'home' | 'cart') => void;
  title?: string;
}

export interface ProductCardProps {
  product: Product;
  addToCart: (product: Product) => void;
  toggleFavorite: (productId: number) => void;
  favorites: number[];
}

export interface CartItemProps {
  item: CartItem;
  updateQuantity: (productId: number, newQuantity: number) => void;
  removeFromCart: (productId: number) => void;
}

export interface PageProps {
  cart: CartItem[];
  favorites: number[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, newQuantity: number) => void;
  toggleFavorite: (productId: number) => void;
  getTotalPrice: () => string;
  setCurrentPage: (page: 'home' | 'cart') => void;
}

export interface UseCartReturn {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, newQuantity: number) => void;
  getTotalPrice: () => string;
}

export type PageType = 'home' | 'cart' | 'login';

export interface UserCredentials {
  email: string;
  password: string;
}

export interface SignUpData extends UserCredentials {
  name: string;
  confirmPassword: string;
}

export interface User {
  id: number;
  name: string;
  email: string;
  createdAt: Date;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

export interface LoginPageProps {
  onLogin: (credentials: UserCredentials) => Promise<void>;
  onSignUp: (data: SignUpData) => Promise<void>;
  setCurrentPage: (page: PageType) => void;
}