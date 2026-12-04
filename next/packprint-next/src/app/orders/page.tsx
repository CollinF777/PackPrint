"use client";
// Order history for the logged-in user.
import { useEffect, useState } from "react";
import Link from "next/link";
import RequireAuth from "@/components/RequireAuth";
import PageIntro from "@/components/PageIntro";
import { api, money, orderNumber } from "@/lib/api";
import { statusLabels, type OrderRow } from "@/lib/types";

function OrdersTable() {
  const [orders, setOrders] = useState<OrderRow[] | null>(null); // null = still loading
  const [error, setError] = useState("");

  useEffect(() => {
    api<{ orders: OrderRow[] }>("/api/orders")
      .then((res) => setOrders(res.orders))
      .catch(() => setError("Could not load your orders."));
  }, []);

  if (error) return <p className="text-red">{error}</p>;
  if (!orders) return <p className="text-muted">Loading orders…</p>;

  return (
    <div className="panel">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold">Recent orders</h2>
        <span className="status status-live">{orders.length} total</span>
      </div>
      <div className="overflow-x-auto">
        <table className="table-base">
          <thead>
            <tr>
              <th>Order</th>
              <th>Date</th>
              <th>Supplier</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 && (
              <tr>
                <td colSpan={6}>
                  No orders yet.{" "}
                  <Link href="/products" className="text-link text-red">
                    Browse products
                  </Link>{" "}
                  to place your first one.
                </td>
              </tr>
            )}
            {orders.map((o) => (
              <tr key={o.id}>
                <td>{orderNumber(o.id)}</td>
                <td>{new Date(o.createdAt).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" })}</td>
                <td>{o.suppliers.join(", ")}</td>
                <td>{o.items.map((i) => `${i.name} ×${i.quantity}`).join(", ")}</td>
                <td>{money(o.total)}</td>
                <td>
                  <span className={`status ${statusLabels[o.status].className}`}>{statusLabels[o.status].label}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm text-muted">Statuses are illustrative. This page is a concept, not live supplier tracking.</p>
    </div>
  );
}

export default function OrdersPage() {
  return (
    <RequireAuth>
      <PageIntro eyebrow="ORDER MANAGEMENT" title="Keep every order in view.">
        A single place to review order progress across supplier partners.
      </PageIntro>
      <OrdersTable />
    </RequireAuth>
  );
}