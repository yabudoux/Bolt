export interface Product {
  id: string;
  name: string;
  nameAm: string;
  price: number;
  image: string;
  category: 'blankets' | 'carpets' | 'home-gadgets';
  colors: string[];
  quantity: number;
  isFeatured: boolean;
  isNewArrival: boolean;
  isBestSeller: boolean;
  description: string;
  descriptionAm: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  customerInfo: {
    name: string;
    address: string;
    phone: string;
    notes: string;
  };
  orderDate: Date;
  total: number;
}

export type Language = 'en' | 'am';