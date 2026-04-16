"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [stock, setStock] = useState<any[]>([]);
  const [form, setForm] = useState({
    product_id: "",
    material: "",
    quantity: "",
    supplier: "",
  });

  const [editingId, setEditingId] = useState<number | null>(null);
  const [search, setSearch] = useState("");

  // Fetch data
  const fetchStock = async () => {
    const res = await fetch("http://localhost:8000/stock/");
    const data = await res.json();
    setStock(data);
  };

  useEffect(() => {
    fetchStock();
  }, []);

  // Add / Update
  const handleSubmit = async (e: any) => {
  e.preventDefault();

  const res = await fetch("http://localhost:8000/stock/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      product_id: form.product_id,
      material: form.material,
      quantity: Number(form.quantity),
      supplier: form.supplier,
    }),
  });

  const data = await res.json();

  if (!res.ok) {
    alert(data.detail); // ❌ SHOW ERROR
    return;
  }

  alert("✅ Stock added successfully!");

  setForm({
    product_id: "",
    material: "",
    quantity: "",
    supplier: "",
  });

  fetchStock();
};

  // Delete
  const handleDelete = async (id: number) => {
    await fetch(`http://localhost:8000/stock/${id}`, {
      method: "DELETE",
    });
    fetchStock();
  };

  // Edit
  const handleEdit = (item: any) => {
    setForm(item);
    setEditingId(item.id);
  };

  // Filter
  const filteredStock = stock.filter((item) =>
    item.material.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-5xl mx-auto bg-white p-6 rounded-xl shadow">

        <h1 className="text-3xl font-bold mb-6 text-center">
          📦 Stock Management
        </h1>

        {/* SEARCH */}
        <input
          placeholder="Search material..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border p-2 mb-4 rounded"
        />

        {/* FORM */}
        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-3 mb-6">

          <input
            placeholder="Product ID"
            value={form.product_id}
            onChange={(e) =>
              setForm({ ...form, product_id: e.target.value })
            }
            className="border p-2 rounded"
          />

          <input
            placeholder="Material"
            value={form.material}
            onChange={(e) =>
              setForm({ ...form, material: e.target.value })
            }
            className="border p-2 rounded"
          />

          <input
            placeholder="Quantity"
            type="number"
            value={form.quantity}
            onChange={(e) =>
              setForm({ ...form, quantity: e.target.value })
            }
            className="border p-2 rounded"
          />

          <input
            placeholder="Supplier"
            value={form.supplier}
            onChange={(e) =>
              setForm({ ...form, supplier: e.target.value })
            }
            className="border p-2 rounded"
          />

          <button className="col-span-2 bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
            {editingId ? "Update Stock" : "Add Stock"}
          </button>
        </form>

        {/* TABLE */}
        <table className="w-full border">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-2">Product ID</th>
              <th className="p-2">Material</th>
              <th className="p-2">Qty</th>
              <th className="p-2">Supplier</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredStock.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center p-4">
                  No data found 😢
                </td>
              </tr>
            ) : (
              filteredStock.map((item) => (
                <tr key={item.id} className="text-center border-t">
                  <td>{item.product_id}</td>
                  <td>{item.material}</td>
                  <td>{item.quantity}</td>
                  <td>{item.supplier}</td>

                  <td className="space-x-2">
                    <button
                      onClick={() => handleEdit(item)}
                      className="bg-yellow-400 px-2 py-1 rounded"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(item.id)}
                      className="bg-red-500 text-white px-2 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

      </div>
    </div>
  );
}