export type ProductCategory = 
  | "Inline Skates"
  | "Protective Gear"
  | "Wheels & Bearings"
  | "Bags & Accessories"
  | "Academy Apparel";

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  price: number; // in SGD
  originalPrice?: number; // for discount badges
  rating: number;
  reviewCount: number;
  image: string;
  badge?: "Best Seller" | "Hot" | "Sale" | "New" | "Staff Pick";
  inStock: boolean;
  stock: number;
  description: string;
  features: string[];
  sizes: string[];
  colors?: string[];
  specs?: Record<string, string>;
  createdAt?: string;
  updatedAt?: string;
}

export interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  selectedSize?: string;
  selectedColor?: string;
  quantity: number;
  category: ProductCategory;
}

export type OrderStatus = "Pending" | "Processing" | "Paid" | "Shipped" | "Delivered" | "Cancelled";

export interface Order {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  postalCode: string;
  unitNumber?: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  paymentMethod: "stripe" | "test" | string;
  stripeSessionId?: string;
  trackingNumber?: string;
  createdAt: string;
  updatedAt?: string;
}
