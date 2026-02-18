'use client';

import { useRouter } from 'next/navigation';

export default function OrdersIndex() {
  const router = useRouter();
  const customers = [1, 2, 3];

  return (
    <div className="max-w-4xl mx-auto p-8">
      <div className="mb-6">
        <button
          onClick={() => router.back()}
          className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 mb-6"
        >
          ← Volver
        </button>
      </div>
      
      <h1 className="text-3xl font-bold mb-8">Clientes</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {customers.map((id) => (
          <a
            key={id}
            href={`/orders/${id}`}
            className="block p-6 border rounded-lg hover:bg-gray-50 hover:border-blue-300 transition-all text-center"
          >
            <h3 className="text-xl font-bold mb-2">Cliente #{id}</h3>
            <span className="text-blue-600 font-semibold">Ver Pedidos</span>
          </a>
        ))}
      </div>
    </div>
  );
}
