'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import OrderForm from '@/components/OrderForm';

export default function CreateOrderPage() {
  const router = useRouter();
  const [selectedCustomerId, setSelectedCustomerId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);

  const customers = [1, 2, 3];

  const handleSelectCustomer = (id: number) => {
    setSelectedCustomerId(id);
    setShowForm(true);
  };

  return (
    <div className="max-w-lg mx-auto">
      <div className="mb-8">
        <button
          onClick={() => router.back()}
          className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
        >
          ← Volver
        </button>
      </div>

      {!showForm ? (
        <div className="bg-white p-8 rounded-lg shadow-md text-center border">
          <h2 className="text-2xl font-bold mb-6">Crear Pedido</h2>
          <p className="text-gray-600 mb-8">Selecciona cliente (1-3):</p>
          
          <div className="space-y-3">
            {customers.map((id) => (
              <button
                key={id}
                onClick={() => handleSelectCustomer(id)}
                className="w-full p-4 border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-blue-300 transition-all font-medium"
              >
                Cliente #{id}
              </button>
            ))}
          </div>
        </div>
      ) : (
        selectedCustomerId && (
          <div>
            <div className="mb-8 p-4 bg-blue-50 rounded-lg border">
              <h3 className="text-xl font-bold text-gray-900">
                Cliente #{selectedCustomerId}
              </h3>
              <button
                onClick={() => setShowForm(false)}
                className="text-sm text-blue-600 hover:underline mt-2"
              >
                Cambiar cliente
              </button>
            </div>
            <OrderForm 
              customerId={selectedCustomerId} 
              onOrderCreated={() => router.push(`/orders/${selectedCustomerId}`)}
            />
          </div>
        )
      )}
    </div>
  );
}
