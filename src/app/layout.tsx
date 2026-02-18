import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Gestión de Pedidos',
  description: 'Aplicación para gestionar pedidos y clientes',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={inter.className}>
        <nav className="bg-blue-600 text-white p-4 shadow-lg">
          <div className="container mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold">📦 Gestión de Pedidos</h1>
            <div className="space-x-4">
              <a href="/orders" className="hover:underline">Lista de Pedidos</a>
              <a href="/create-order" className="hover:underline">Nuevo Pedido</a>
            </div>
          </div>
        </nav>
        <main className="container mx-auto p-6 min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
