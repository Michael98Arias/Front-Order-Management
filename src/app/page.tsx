export default function Home() {
  return (
    <div className="text-center py-20">
      <h1 className="text-5xl font-bold text-gray-900 mb-6">
        📦 Gestión de Pedidos
      </h1>
      <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
        Gestiona los pedidos de tus clientes de forma fácil y eficiente. 
        Crea nuevos pedidos y consulta el historial completo.
      </p>
      <div className="space-x-4">
        <a
          href="/create-order"
          className="inline-flex items-center px-8 py-4 bg-blue-600 border border-transparent rounded-lg shadow-lg text-lg font-semibold text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition duration-200"
        >
          + Nuevo Pedido
        </a>
        <a
          href="/orders"
          className="inline-flex items-center px-8 py-4 bg-gray-100 border border-gray-300 rounded-lg shadow-lg text-lg font-semibold text-gray-900 hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition duration-200"
        >
          Ver Pedidos
        </a>
      </div>
      <div className="mt-12 text-sm text-gray-500">
        <p>Clientes disponibles: 1, 2, 3...</p>
      </div>
    </div>
  );
}
