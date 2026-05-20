"use client";

import { Users, IndianRupee, Map as MapIcon, ShieldAlert } from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="flex flex-col p-4 space-y-6 pb-20 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-2">
        <h1 className="text-2xl font-bold text-gray-800">Admin Dashboard</h1>
        <span className="bg-red-100 text-red-800 text-xs font-bold px-2 py-1 rounded border border-red-200 flex items-center gap-1">
          <ShieldAlert size={14} /> Protected
        </span>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          <div className="text-gray-500 text-sm font-bold flex items-center gap-2 mb-1">
            <Users size={16} /> Total Families
          </div>
          <div className="text-2xl font-bold text-brij-maroon">12,489</div>
          <div className="text-xs text-green-600 font-bold mt-1">+43 today</div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          <div className="text-gray-500 text-sm font-bold flex items-center gap-2 mb-1">
            <IndianRupee size={16} /> Revenue
          </div>
          <div className="text-2xl font-bold text-green-700">₹4.2L</div>
          <div className="text-xs text-green-600 font-bold mt-1">+₹12k today</div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          <div className="text-gray-500 text-sm font-bold flex items-center gap-2 mb-1">
            <MapIcon size={16} /> Top City
          </div>
          <div className="text-xl font-bold text-gray-800">Delhi NCR</div>
          <div className="text-xs text-gray-500 font-bold mt-1">3,240 records</div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
          <div className="text-gray-500 text-sm font-bold flex items-center gap-2 mb-1">
            <Users size={16} /> Top Gotra
          </div>
          <div className="text-xl font-bold text-gray-800">Kashyap</div>
          <div className="text-xs text-gray-500 font-bold mt-1">1,890 families</div>
        </div>
      </div>

      {/* Recent Registrations Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center">
          <h2 className="font-bold text-gray-800">Recent Registrations</h2>
          <button className="text-sm text-brij-saffron font-bold">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-600 font-bold border-b border-gray-200">
              <tr>
                <th className="px-4 py-3">ID</th>
                <th className="px-4 py-3">Family</th>
                <th className="px-4 py-3">City</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: "BB-12489", name: "Sharma", city: "Meerut" },
                { id: "BB-12488", name: "Gupta", city: "Jaipur" },
                { id: "BB-12487", name: "Singh", city: "Patna" },
                { id: "BB-12486", name: "Verma", city: "Delhi" },
              ].map((row, i) => (
                <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3 font-mono text-xs">{row.id}</td>
                  <td className="px-4 py-3 font-bold">{row.name}</td>
                  <td className="px-4 py-3 text-gray-600">{row.city}</td>
                  <td className="px-4 py-3">
                    <button className="text-blue-600 font-bold text-xs hover:underline">Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Tools */}
      <div className="grid grid-cols-2 gap-3">
         <button className="bg-gray-800 text-white font-bold py-3 rounded-lg shadow-sm">Export to Excel</button>
         <button className="bg-gray-800 text-white font-bold py-3 rounded-lg shadow-sm">Merge Records</button>
      </div>
    </div>
  );
}
