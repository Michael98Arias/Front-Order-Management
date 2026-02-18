"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import OrderList from "@/components/OrderList";
import { ordersApi } from "@/lib/api";
import { PaginatedOrders } from "@/lib/types";
import axios from "axios";

export default function CustomerOrdersPage() {
  const params = useParams();
  const router = useRouter();
  const customerId = parseInt(params.customerId as string);

  const [ordersData, setOrdersData] = useState<PaginatedOrders | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchOrders = useCallback(
    async (page: number = 1) => {
      try {
        setLoading(true);
        const data = await ordersApi.getOrdersByCustomer(customerId, page);
        setOrdersData(data);
      } catch (err: unknown) {
        if (err instanceof Error && axios.isAxiosError(err)) {
          setError(
            (err.response?.data?.error as string) ||
              "Error al cargar los pedidos",
          );
        } else {
          setError("Error inesperado");
        }
      } finally {
        setLoading(false);
      }
    },
    [customerId],
  );

  useEffect(() => {
    if (customerId) {
      fetchOrders();
    }
  }, [customerId, fetchOrders]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (ordersData && ordersData.orders.length === 0) {
    return (
      <div className="max-w-2xl mx-auto text-center py-20">
        <div className="mb-8">
          <button
            onClick={() => router.back()}
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            ← Volver a Clientes
          </button>
        </div>

        <div className="space-y-6">
          <h1 className="text-4xl font-bold text-gray-900">
            Cliente #{customerId}
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-md mx-auto">
            No hay pedidos registrados aún para este cliente.
          </p>
          <a
            href={`/create-order`}
            className="inline-flex items-center px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 text-lg"
          >
            ➕ Crear Primer Pedido
            <span className="ml-2 text-blue-100">(ID: {customerId})</span>
          </a>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <button
          onClick={() => router.back()}
          className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          ← Volver
        </button>
      </div>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Pedidos del Cliente #{customerId}
        </h1>
        <p className="mt-2 text-lg text-gray-600">
          Página {ordersData?.page} de {ordersData?.total_pages} (
          {ordersData?.total} total)
        </p>
      </div>

      {ordersData && (
        <OrderList
          orders={ordersData.orders}
          onPageChange={fetchOrders}
          total={ordersData.total}
          currentPage={ordersData.page}
          totalPages={ordersData.total_pages}
        />
      )}
    </div>
  );
}
