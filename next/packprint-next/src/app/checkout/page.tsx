"use client";
// Checkout. requires login and the API checks the token again.
// We send only { sku, quantity } for each item; the server looks up the real prices.
import { useState } from "react";
import Link from "next/link";
import RequireAuth from "@/components/RequireAuth";
import PageIntro from "@/components/PageIntro";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { api, money, orderNumber } from "@/lib/api";

function CheckoutForm() {
  const { user } = useAuth();
  const { items, subtotal, clear } = useCart();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [placed, setPlaced] = useState<{ orderId: number; total: number } | null>(null);

  // After a successful order, show a confirmation instead of the form.
  if (placed) {
    return (
      <div className="panel max-w-xl">
        <h2 className="h2 mb-2">Order {orderNumber(placed.orderId)} received</h2>
        <p className="mb-4 text-muted">Thank you! Your demo order total was {money(placed.total)}.</p>
        <Link href="/orders" className="btn">
          View my orders →
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <p>
        Your cart is empty.{" "}
        <Link href="/products" className="text-link text-red">
          Browse products
        </Link>{" "}
        first.
      </p>
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const f = new FormData(e.currentTarget);
    try {
      const res = await api<{ orderId: number; total: number }>("/api/orders", {
        body: {
          business: f.get("business"),
          contact: f.get("contact"),
          email: f.get("email"),
          phone: f.get("phone"),
          address: f.get("address"),
          city: f.get("city"),
          zip: f.get("zip"),
          notes: f.get("notes"),
          items: items.map((i) => ({ sku: i.sku, quantity: i.quantity })),
        },
      });
      clear(); // empty the cart now that the order exists
      setPlaced(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not place the order.");
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <form onSubmit={onSubmit} className="panel space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          {/* Business, contact and email are pre-filled from the account to save typing. */}
          <label>
            Business name
            <input name="business" required defaultValue={user?.businessName} className="field mt-1" />
          </label>
          <label>
            Contact name
            <input name="contact" required defaultValue={user?.contactName} className="field mt-1" />
          </label>
          <label>
            Email address
            <input name="email" type="email" required defaultValue={user?.email} className="field mt-1" />
          </label>
          <label>
            Phone (optional)
            <input name="phone" type="tel" placeholder="(555) 555-5555" className="field mt-1" />
          </label>
          <label className="sm:col-span-2">
            Shipping address
            <input name="address" required placeholder="Street address" className="field mt-1" />
          </label>
          <label>
            City
            <input name="city" required className="field mt-1" />
          </label>
          <label>
            ZIP / postal code
            <input name="zip" required minLength={4} className="field mt-1" />
          </label>
          <label className="sm:col-span-2">
            Order notes
            <textarea name="notes" rows={3} placeholder="Delivery instructions or purchasing notes" className="field mt-1" />
          </label>
        </div>
        <button className="btn" disabled={busy}>
          {busy ? "Placing order…" : "Submit demo order →"}
        </button>
        <p className="form-message text-red" role="alert">
          {error}
        </p>
      </form>

      <aside className="panel h-fit space-y-2">
        <h2 className="text-xl font-bold">Your items</h2>
        {items.map((i) => (
          <div key={i.sku} className="flex justify-between text-sm">
            <span>
              {i.name} × {i.quantity}
            </span>
            <span>{money(i.price * i.quantity)}</span>
          </div>
        ))}
        <div className="flex justify-between border-t border-line pt-2 font-bold">
          <span>Estimated total</span>
          <span>{money(subtotal)}</span>
        </div>
        <p className="text-sm text-muted">Final prices are confirmed by the server when you submit.</p>
      </aside>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <RequireAuth>
      <PageIntro eyebrow="CHECKOUT" title="Where should we send your order?">
        This is a demonstration form only. Do not enter real payment information.
      </PageIntro>
      <CheckoutForm />
    </RequireAuth>
  );
}