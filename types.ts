
export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  philosophy: string;
  category: 'Merch' | 'Thrift' | 'Accessories';
  imageUrl: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface BlogPost {
  id: number;
  title: string;
  author: string;
  date: string;
  excerpt: string;
  content: string;
  imageUrl: string;
}

export interface Order {
  id: string;
  date: string;
  total: number;
  status: 'Processing' | 'Shipped' | 'Delivered';
  items: CartItem[];
}
