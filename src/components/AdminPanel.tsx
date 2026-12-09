"use client";

import { useState } from "react";

type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  image: string;
  stock: number;
};

type OrderItem = {
  name: string;
  quantity: number;
  price: number;
};

type CustomerOrder = {
  id: string;
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  createdAt: string;
  items: OrderItem[];
  total: number;
  paymentMethod: string;
  paymentStatus: string;
  status: string;
};

type Props = {
  products: Product[];
  orders: CustomerOrder[];
};

function getAvailableStatuses(currentStatus: string) {
  if (currentStatus === "Pending") {
    return ["Confirmed", "Cancelled"];
  }

  if (currentStatus === "Confirmed") {
    return ["Shipped", "Cancelled"];
  }

  if (currentStatus === "Shipped") {
    return ["Delivered"];
  }

  if (currentStatus === "Return Requested") {
    return ["Returned", "Delivered"];
  }

  return [];
}

const emptyProduct = {
  name: "",
  price: "",
  category: "",
  description: "",
  image: "",
  stock: "",
};

export default function AdminPanel({ products: initialProducts, orders: initialOrders }: Props) {
  const [products, setProducts] = useState(initialProducts);
  const [orders, setOrders] = useState(initialOrders);
  const [newProduct, setNewProduct] = useState(emptyProduct);
  const [message, setMessage] = useState("");

  function updateProduct(productId: string, field: keyof Product, value: string) {
    setProducts((currentProducts) =>
      currentProducts.map((product) =>
        product.id === productId
          ? {
              ...product,
              [field]: field === "price" || field === "stock" ? Number(value) : value,
            }
          : product
      )
    );
  }

  async function createProduct(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...newProduct,
          price: Number(newProduct.price),
          stock: Number(newProduct.stock),
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        setMessage(result.message || "Could not add product.");
        return;
      }

      window.location.reload();
    } catch {
      setMessage("Could not connect to the store. Please try again.");
    }
  }

  async function saveProduct(product: Product) {
    setMessage("");

    try {
      const response = await fetch(`/api/products/${product.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: product.name,
          price: product.price,
          category: product.category,
          description: product.description,
          image: product.image,
          stock: product.stock,
        }),
      });
      const result = await response.json();
      setMessage(response.ok ? "Product updated." : result.message || "Could not update product.");
    } catch {
      setMessage("Could not connect to the store. Please try again.");
    }
  }

  async function deleteProduct(productId: string) {
    if (!window.confirm("Delete this product?")) {
      return;
    }

    setMessage("");

    try {
      const response = await fetch(`/api/products/${productId}`, { method: "DELETE" });
      const result = await response.json();

      if (!response.ok) {
        setMessage(result.message || "Could not delete product.");
        return;
      }

      setProducts((currentProducts) =>
        currentProducts.filter((product) => product.id !== productId)
      );
      setMessage("Product deleted.");
    } catch {
      setMessage("Could not connect to the store. Please try again.");
    }
  }

  async function updateOrder(orderId: string, status: string) {
    setMessage("");

    try {
      const response = await fetch(`/api/admin/orders/${orderId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const result = await response.json();

      if (!response.ok) {
        setMessage(result.message || "Could not update order.");
        return;
      }

      setOrders((currentOrders) =>
        currentOrders.map((order) =>
          order.id === orderId
            ? {
                ...order,
                status: result.status,
                paymentStatus: result.status === "Delivered"
                  ? "Paid"
                  : result.status === "Returned"
                    ? "Refunded"
                    : order.paymentStatus,
              }
            : order
        )
      );
      setMessage("Order status updated.");
    } catch {
      setMessage("Could not connect to the store. Please try again.");
    }
  }

  return (
    <div className="space-y-10">
      {message && (
        <p role="status" className="rounded-lg bg-blue-50 p-4 text-blue-800">
          {message}
        </p>
      )}

      <section className="rounded-xl border bg-white p-5">
        <h2 className="text-xl font-bold text-gray-900">Add Product</h2>
        <form onSubmit={createProduct} className="mt-4 grid gap-4 sm:grid-cols-2">
          <input required placeholder="Name" value={newProduct.name} onChange={(event) => setNewProduct({ ...newProduct, name: event.target.value })} className="rounded-lg border p-3" />
          <input required type="number" min="0.01" step="0.01" placeholder="Price" value={newProduct.price} onChange={(event) => setNewProduct({ ...newProduct, price: event.target.value })} className="rounded-lg border p-3" />
          <input required placeholder="Category" value={newProduct.category} onChange={(event) => setNewProduct({ ...newProduct, category: event.target.value })} className="rounded-lg border p-3" />
          <input required type="number" min="0" step="1" placeholder="Stock" value={newProduct.stock} onChange={(event) => setNewProduct({ ...newProduct, stock: event.target.value })} className="rounded-lg border p-3" />
          <input placeholder="Image URL or /images/products/..." value={newProduct.image} onChange={(event) => setNewProduct({ ...newProduct, image: event.target.value })} className="rounded-lg border p-3 sm:col-span-2" />
          <textarea required placeholder="Description" value={newProduct.description} onChange={(event) => setNewProduct({ ...newProduct, description: event.target.value })} className="rounded-lg border p-3 sm:col-span-2" />
          <button type="submit" className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700 sm:col-span-2 sm:justify-self-start">
            Add Product
          </button>
        </form>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold text-gray-900">Manage Products</h2>
        <div className="space-y-4">
          {products.map((product) => (
            <article key={product.id} className="rounded-xl border bg-white p-5">
              <div className="grid gap-3 sm:grid-cols-2">
                <input aria-label="Product name" value={product.name} onChange={(event) => updateProduct(product.id, "name", event.target.value)} className="rounded-lg border p-3" />
                <input aria-label="Product price" type="number" min="0.01" step="0.01" value={product.price} onChange={(event) => updateProduct(product.id, "price", event.target.value)} className="rounded-lg border p-3" />
                <input aria-label="Product category" value={product.category} onChange={(event) => updateProduct(product.id, "category", event.target.value)} className="rounded-lg border p-3" />
                <input aria-label="Product stock" type="number" min="0" step="1" value={product.stock} onChange={(event) => updateProduct(product.id, "stock", event.target.value)} className="rounded-lg border p-3" />
                <input aria-label="Product image" placeholder="Image URL or /images/products/..." value={product.image} onChange={(event) => updateProduct(product.id, "image", event.target.value)} className="rounded-lg border p-3 sm:col-span-2" />
                <textarea aria-label="Product description" value={product.description} onChange={(event) => updateProduct(product.id, "description", event.target.value)} className="rounded-lg border p-3 sm:col-span-2" />
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <button type="button" onClick={() => saveProduct(product)} className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700">
                  Save Changes
                </button>
                <button type="button" onClick={() => deleteProduct(product.id)} className="rounded-lg border border-red-300 px-4 py-2 font-semibold text-red-600 hover:bg-red-50">
                  Delete
                </button>
              </div>
            </article>
          ))}
          {products.length === 0 && <p className="rounded-lg border bg-white p-5 text-gray-600">No products available.</p>}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold text-gray-900">Manage Orders</h2>
        <div className="space-y-4">
          {orders.map((order) => (
            <article key={order.id} className="rounded-xl border bg-white p-5">
              <div className="flex flex-col gap-2 sm:flex-row sm:justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">Order #{order.id.slice(-8)}</h3>
                  <p className="text-sm text-gray-600">{order.customerName} · {new Date(order.createdAt).toLocaleDateString()}</p>
                  <p className="text-sm text-gray-600">Phone: {order.customerPhone}</p>
                  <p className="text-sm text-gray-600">Address: {order.deliveryAddress}</p>
                </div>
                <p className="font-semibold text-blue-700">{order.status}</p>
              </div>
              <div className="mt-3 space-y-1 text-sm text-gray-700">
                {order.items.map((item, index) => (
                  <p key={`${order.id}-${index}`}>{item.name} × {item.quantity}</p>
                ))}
                <p>₹{order.total.toLocaleString("en-IN")} · {order.paymentMethod} ({order.paymentStatus})</p>
              </div>
              {getAvailableStatuses(order.status).length > 0 && (
                <form
                  className="mt-4 flex flex-col gap-3 sm:flex-row"
                  onSubmit={(event) => {
                    event.preventDefault();
                    const formData = new FormData(event.currentTarget);
                    void updateOrder(order.id, String(formData.get("status")));
                  }}
                >
                  <select name="status" defaultValue="" required className="rounded-lg border p-3">
                    <option value="" disabled>Choose a status</option>
                    {getAvailableStatuses(order.status).map((status) => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                  <button type="submit" className="rounded-lg border border-blue-300 px-4 py-2 font-semibold text-blue-700 hover:bg-blue-50">
                    Update Status
                  </button>
                </form>
              )}
            </article>
          ))}
          {orders.length === 0 && <p className="rounded-lg border bg-white p-5 text-gray-600">No orders available.</p>}
        </div>
      </section>
    </div>
  );
}
