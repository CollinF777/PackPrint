"use client";
// Shopping cart guests can build a cart. Logging in is only required to check out.
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { money } from "@/lib/api";
import PageIntro from "@/components/PageIntro";

export default function CartPage() {
  const { items, subtotal, setQuantity, remove } = useCart();
  const { user, loading } = useAuth();

  // Logged-in users go straight to checkout; guests go to login first,
  // and /login sends them back to /checkout afterwards (via ?next=).
  const checkoutHref = user ? "/checkout" : "/login?next=/checkout";

  return (
    <>
      <PageIntro eyebrow="YOUR ORDER" title="Shopping cart">
        Review your selected items before continuing to checkout.
      </PageIntro>

      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <section className="panel">
          {items.length === 0 ? (
            <p>
              Your cart is empty.{" "}
              <Link href="/products" className="text-link text-red">
                Browse products
              </Link>{" "}
              to add something.
            </p>
          ) : (
            <ul className="divide-y divide-line">
              {items.map((item) => (
                <li key={item.sku} className="flex flex-wrap items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
                  <div>
                    <strong>{item.name}</strong>
                    <p className="text-sm text-muted">{money(item.price)} each</p>
                  </div>
                  <div className="flex items-center gap-3">
                    {/* Decrease quantity */}
                    <button
                      className="btn btn-small btn-dark"
                      aria-label={`Decrease quantity of ${item.name}`}
                      onClick={() => setQuantity(item.sku, item.quantity - 1)}
                    >
                      −
                    </button>

                    {/* Editable quantity */}
                    <input
                      type="number"
                      min="1"
                      step="1"
                      value={item.quantity}
                      aria-label={`Quantity of ${item.name}`}
                      className="w-16 rounded-lg border border-line bg-white px-2 py-2 text-center font-bold"
                      onChange={(e) => {
                        const quantity = Number(e.target.value);

                        if (Number.isInteger(quantity) && quantity >= 1) {
                          setQuantity(item.sku, quantity);
                        }
                      }}
                    />

                    {/* Increase quantity */}
                    <button
                      className="btn btn-small btn-dark"
                      aria-label={`Increase quantity of ${item.name}`}
                      onClick={() => setQuantity(item.sku, item.quantity + 1)}
                    >
                      +
                    </button>

                    <strong className="w-24 text-right">
                      {money(item.price * item.quantity)}
                    </strong>

                    <button
                      className="text-sm text-muted underline"
                      onClick={() => remove(item.sku)}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>

        <aside className="panel h-fit space-y-3">
          <h2 className="text-xl font-bold">Order summary</h2>
          <div className="flex justify-between">
            <span>Subtotal</span>
            <strong>{money(subtotal)}</strong>
          </div>
          <div className="flex justify-between text-muted">
            <span>Estimated shipping</span>
            <span>Calculated later</span>
          </div>
          <div className="flex justify-between border-t border-line pt-3 text-lg">
            <span>Estimated total</span>
            <strong>{money(subtotal)}</strong>
          </div>
          {/* Disabled while the cart is empty */}
          {items.length === 0 ? (
            <span className="btn btn-full opacity-50" aria-disabled="true">
              Continue to checkout →
            </span>
          ) : (
            <Link href={checkoutHref} className="btn btn-full">
              {!loading && !user ? "Log in to check out →" : "Continue to checkout →"}
            </Link>
          )}
          <p className="text-sm text-muted">No payment is collected by this prototype.</p>
        </aside>
      </div>
    </>
  );
}