"use client";
// Product catalog guests can browse and add to the cart; they only need to log in at checkout.
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { api, money } from "@/lib/api";
import { useCart } from "@/context/CartContext";
import { categoryLabels, type Product } from "@/lib/types";
import PageIntro from "@/components/PageIntro";

export default function ProductsPage() {
  const { add } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [justAdded, setJustAdded] = useState(""); // sku of the item we just added (for the button feedback)

  // Load the catalog from the API once.
  useEffect(() => {
    api<{ products: Product[] }>("/api/products")
      .then((res) => setProducts(res.products))
      .catch(() => setError("Could not load products. Please try again."))
      .finally(() => setLoading(false));
  }, []);

  const visible = useMemo(
    () =>
      products.filter(
        (p) =>
          (!category || p.category === category) &&
          p.name.toLowerCase().includes(search.trim().toLowerCase())
      ),
    [products, search, category]
  );

  function handleAdd(p: Product) {
    add({ sku: p.sku, name: p.name, price: p.price });
    setJustAdded(p.sku);
    setTimeout(() => setJustAdded(""), 1200);
  }

  return (
    <>
      <PageIntro eyebrow="PRODUCT CATALOG" title="Find the right supplies.">
        Browse sample products from our supplier partners.
      </PageIntro>

      <div className="mb-4 flex flex-wrap gap-4">
        <label className="min-w-64 flex-1">
          <span className="sr-only">Search products</span>
          <input
            type="search"
            className="field"
            placeholder="Search boxes, labels, business cards..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
        <label className="flex items-center gap-2 font-bold">
          Category
          <select className="field w-auto" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">All categories</option>
            {Object.entries(categoryLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <p className="mb-4 text-sm text-muted" aria-live="polite">
        {loading ? "Loading products…" : error || `Showing ${visible.length} of ${products.length} products`}
      </p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <article key={p.id} className="panel flex flex-col p-0">
            <div className="relative h-48 overflow-hidden rounded-t-2xl bg-paper">
              <Image src={`/images/${p.image}`} alt={p.imageAlt} fill sizes="(min-width: 1024px) 360px, 50vw" className="object-cover" />
            </div>
            <div className="flex flex-1 flex-col gap-2 p-5">
              <div className="flex items-center justify-between text-sm">
                <span className="pill">{categoryLabels[p.category]}</span>
                <span className="text-muted">{p.supplier}</span>
              </div>
              <h2 className="text-lg font-bold">{p.name}</h2>
              <p className="flex-1 text-muted">{p.description}</p>
              <div className="flex items-center justify-between pt-2">
                <strong>
                  {money(p.price)} <small className="font-normal text-muted">/{p.unit}</small>
                </strong>
                <button className="btn btn-small" onClick={() => handleAdd(p)}>
                  {justAdded === p.sku ? "Added ✓" : "Add to cart"}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="notice">
        <strong>Prototype pricing:</strong> These prices and supplier listings are fictional examples for the concept of PackPrint, not real offers.
      </div>
    </>
  );
}