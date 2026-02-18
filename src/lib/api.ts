import axios, { AxiosError } from "axios";
import { Order, PaginatedOrders, Customer } from "./types";

const API_URL =
  process.env.NEXT_PUBLIC_ORDERS_API_URL || "http://localhost:3001";
const CUSTOMERS_API_URL =
  process.env.NEXT_PUBLIC_CUSTOMERS_API_URL || "http://localhost:3002";

const api = axios.create({
  baseURL: API_URL,
});

interface ApiErrorResponse {
  error?: string;
}

export const handleApiError = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<ApiErrorResponse>;
    return (
      axiosError.response?.data?.error ||
      axiosError.message ||
      "Error del servidor"
    );
  }
  return "Error inesperado";
};

export const ordersApi = {
  getOrdersByCustomer: async (
    customerId: number,
    page: number = 1,
    perPage: number = 20,
  ): Promise<PaginatedOrders> => {
    const response = await api.get(`/orders/customer/${customerId}`, {
      params: { page, per_page: perPage },
    });
    return response.data;
  },

  createOrder: async (
    orderData: Omit<Order, "id" | "created_at">,
  ): Promise<Order> => {
    const response = await api.post("/orders", orderData);
    return response.data;
  },

  getCustomer: async (customerId: number): Promise<Customer> => {
    const response = await axios.get(
      `${CUSTOMERS_API_URL}/customers/${customerId}`,
    );
    return response.data;
  },

  getCustomers: async (): Promise<Customer[]> => {
    const response = await axios.get(`${CUSTOMERS_API_URL}/customers`);
    return response.data;
  },
};
