'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('products');

  return (
    <div className="min-h-screen bg-black text-white p-8 pt-24">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      <div className="flex gap-4 mb-8">
        <button
          onClick={() => setActiveTab('products')}
          className={`px-4 py-2 ${activeTab === 'products' ? 'bg-white text-black' : 'border border-zinc-700 text-zinc-400'}`}
        >
          Products
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`px-4 py-2 ${activeTab === 'orders' ? 'bg-white text-black' : 'border border-zinc-700 text-zinc-400'}`}
        >
          Orders
        </button>
      </div>

      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {activeTab === 'products' ? (
          <div>
            <h2 className="text-xl mb-4 text-zinc-300">Product Inventory</h2>
            <div className="bg-zinc-900 border border-zinc-800 rounded p-4">
              <div className="grid grid-cols-4 border-b border-zinc-700 pb-2 mb-2 font-bold">
                <div>Name</div>
                <div>Price</div>
                <div>Stock</div>
                <div>Actions</div>
              </div>
              <div className="grid grid-cols-4 items-center py-2 text-zinc-400 hover:bg-zinc-800 px-2 rounded transition-colors">
                <div>Cyber Hoodie</div>
                <div>$120.00</div>
                <div>42</div>
                <div><button className="text-blue-400 hover:text-blue-300">Edit</button></div>
              </div>
            </div>
            <button className="mt-4 px-6 py-2 bg-zinc-800 hover:bg-zinc-700 transition-colors rounded">Add Product</button>
          </div>
        ) : (
          <div>
            <h2 className="text-xl mb-4 text-zinc-300">Recent Orders</h2>
            <div className="bg-zinc-900 border border-zinc-800 rounded p-4">
              <div className="grid grid-cols-4 border-b border-zinc-700 pb-2 mb-2 font-bold">
                <div>Order ID</div>
                <div>Customer</div>
                <div>Status</div>
                <div>Total</div>
              </div>
              <div className="grid grid-cols-4 items-center py-2 text-zinc-400 hover:bg-zinc-800 px-2 rounded transition-colors">
                <div>#10042</div>
                <div>jules@example.com</div>
                <div className="text-green-400">Paid</div>
                <div>$120.00</div>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
