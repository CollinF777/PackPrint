"use client";
// Supplier sync dashboard. ADMIN ONLY.
// Two layers of protection:
//   1) <RequireAuth role="admin"> hides the page from everyone else in the browser.
//   2) /api/admin/sync checks the admin role on the server, so the data can't be fetched directly.
import { useEffect, useState } from "react";
import RequireAuth from "@/components/RequireAuth";
import PageIntro from "@/components/PageIntro";
import { api } from "@/lib/api";

type Partner = { name: string; inbound: string; outbound: string; lastActivity: string; status: "live" | "pending" };
type SyncData = { stats: { supplierCount: number; productCount: number }; partners: Partner[] };

function SyncDashboard() {
  const [data, setData] = useState<SyncData | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("No live supplier systems are connected.");

  useEffect(() => {
    api<SyncData>("/api/admin/sync").then(setData).catch((e) => setError(e.message));
  }, []);

  if (error) return <p className="text-red">{error}</p>;
  if (!data) return <p className="text-muted">Loading…</p>;

  const pending = data.partners.filter((p) => p.status === "pending").length;

  // Demo button: only changes a message in the browser. No real supplier APIs are called.
  function simulateSync() {
    setMessage("Simulated sync complete at " + new Date().toLocaleTimeString() + ". No live supplier systems were contacted.");
  }

  const stats = [
    { label: "Supplier connections", value: data.stats.supplierCount, note: "Illustrative partners" },
    { label: "Catalog items", value: data.stats.productCount, note: "Products in the database" },
    { label: "Needs attention", value: pending, note: "Simulated pending sync" },
  ];

  return (
    <>
      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <article key={s.label} className="panel">
            <span className="text-sm text-muted">{s.label}</span>
            <strong className="block text-3xl">{s.value}</strong>
            <small className="text-muted">{s.note}</small>
          </article>
        ))}
      </div>

      <section className="panel">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">Integration activity</h2>
          <button className="btn btn-small" onClick={simulateSync}>
            Simulate sync
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="table-base">
            <thead>
              <tr>
                <th>Partner</th>
                <th>Inbound data</th>
                <th>Outbound data</th>
                <th>Last activity</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {data.partners.map((p) => (
                <tr key={p.name}>
                  <td>{p.name}</td>
                  <td>{p.inbound}</td>
                  <td>{p.outbound}</td>
                  <td>{p.lastActivity}</td>
                  <td>
                    <span className={`status ${p.status === "live" ? "status-live" : "status-pending"}`}>
                      {p.status === "live" ? "Connected · demo" : "Pending · demo"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="form-message" aria-live="polite">
          {message}
        </p>
      </section>

      <div className="notice">
        <strong>Demo only:</strong> The sync numbers are simulated. Nothing here connects to real supplier systems yet.
      </div>
    </>
  );
}

export default function SyncPage() {
  return (
    <RequireAuth role="admin">
      <PageIntro eyebrow="OPERATIONS (ADMIN)" title="Supplier data, at a glance.">
        Monitor the two-way exchange of product and order information with supplier partners.
      </PageIntro>
      <SyncDashboard />
    </RequireAuth>
  );
}