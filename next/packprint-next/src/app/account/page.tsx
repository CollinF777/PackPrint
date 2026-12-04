"use client";
// Account page: profile details and purchasing stats. 
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import RequireAuth from "@/components/RequireAuth";
import PageIntro from "@/components/PageIntro";
import { useAuth } from "@/context/AuthContext";
import { api, money } from "@/lib/api";
import type { User } from "@/lib/types";

type AccountData = { user: User; stats: { orderCount: number; supplierCount: number; totalSpent: number } };

function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <section className="panel max-w-2xl">
      <h2 className="mb-1 text-xl font-bold">Contact the PackPrint team</h2>
      <p className="mb-4 text-muted">Questions about an order or a supplier? Send us a note.</p>
      {sent ? (
        <p className="form-message text-green" role="status">
          Thanks! This is a demo, so your message was not actually sent.
        </p>
      ) : (
        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <label className="block">
            Topic
            <select name="topic" className="field mt-1" defaultValue="order">
              <option value="order">Order question</option>
              <option value="supplier">Supplier question</option>
              <option value="account">Account help</option>
              <option value="other">Something else</option>
            </select>
          </label>
          <label className="block">
            Message
            <textarea name="message" required rows={4} maxLength={1000} className="field mt-1" />
          </label>
          <button className="btn">Send message</button>
        </form>
      )}
    </section>
  );
}

function AccountPanel() {
  const { logout } = useAuth();
  const router = useRouter();
  const [data, setData] = useState<AccountData | null>(null);

  useEffect(() => {
    api<AccountData>("/api/account").then(setData).catch(() => {});
  }, []);

  if (!data) return <p className="text-muted">Loading your account…</p>;

  const { user, stats } = data;
  // Initials for the avatar circle, e.g. "Jane Doe" -> "JD"
  const initials = user.contactName.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
  const firstName = user.contactName.split(" ")[0];

  return (
    <section className="panel max-w-2xl">
      <div className="mb-4 grid h-14 w-14 place-items-center rounded-full bg-yellow text-xl font-bold">{initials}</div>
      <p className="eyebrow">{user.businessName}</p>
      <h2 className="h2 mb-2">Welcome back, {firstName}.</h2>
      <p className="mb-6 text-muted">
        {user.email}
        {user.role === "admin" && <span className="status status-live ml-2">Admin</span>}
      </p>

      <div className="mb-6 grid grid-cols-3 gap-4 text-center">
        <div className="rounded-xl bg-paper p-4">
          <strong className="block text-2xl">{stats.orderCount}</strong>
          <span className="text-sm text-muted">Orders</span>
        </div>
        <div className="rounded-xl bg-paper p-4">
          <strong className="block text-2xl">{stats.supplierCount}</strong>
          <span className="text-sm text-muted">Past suppliers</span>
        </div>
        <div className="rounded-xl bg-paper p-4">
          <strong className="block text-2xl">{money(stats.totalSpent)}</strong>
          <span className="text-sm text-muted">Total spent</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link href="/orders" className="btn">
          View orders →
        </Link>
        <button
          className="btn btn-dark"
          onClick={() => {
            logout();
            router.push("/");
          }}
        >
          Log out
        </button>
      </div>
    </section>
  );
}

export default function AccountPage() {
  return (
    <RequireAuth>
      <PageIntro eyebrow="CUSTOMER WORKSPACE" title="Your business, all in one place." />
      <div className="space-y-6">
        <AccountPanel />
        <ContactForm />
      </div>
    </RequireAuth>
  );
}