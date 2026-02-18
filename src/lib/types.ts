export interface Order {
  id: number;
  customer_id: number;
  product_name: string;
  quantity: number;
  price: number;
  status: string;
  created_at: string;
}

export interface Customer {
  id: number;
  name: string;
  address: string;
  orders_count: number;
}

export interface PaginatedOrders {
  orders: Order[];
  total: number;
  page: number;
  per_page: number;
  total_pages: number;
}
