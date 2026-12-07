"use client";
/* 
 Admin-only list of everyone registered on the platform, with buttons to make someone an
 admin (or remove their admin access) and to deactivate / reactivate accounts.
 Protected twice:
 <RequireAuth role="admin"> hides the page from non-admins.
 /api/admin/users checks the admin role on the server for both reading and changing.
*/
import { useEffect, useState } from "react";
import RequireAuth from "@/components/RequireAuth";
import PageIntro from "@/components/PageIntro";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/lib/api";
import type { AdminUser } from "@/lib/types";

function UsersTable() {
  const { user: me } = useAuth();
  const [users, setUsers] = useState<AdminUser[] | null>(null); // null = still loading
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busyId, setBusyId] = useState<number | null>(null); // which row is being saved

  useEffect(() => {
    api<{ users: AdminUser[] }>("/api/admin/users")
      .then((res) => setUsers(res.users))
      .catch((e) => setError(e.message));
  }, []);

  // Change one user's role and/or active status, then update the row on screen.
  async function updateUser(target: AdminUser, patch: Partial<Pick<AdminUser, "role" | "isActive">>, doneMessage: string) {
    setMessage("");
    setBusyId(target.id);
    try {
      await api("/api/admin/users", { method: "PATCH", body: { userId: target.id, ...patch } });
      setUsers((prev) => prev?.map((u) => (u.id === target.id ? { ...u, ...patch } : u)) ?? prev);
      setMessage(`${target.email} ${doneMessage}`);
    } catch (e) {
      setMessage(e instanceof Error ? e.message : "Could not update the user.");
    } finally {
      setBusyId(null);
    }
  }

  if (error) return <p className="text-red">{error}</p>;
  if (!users) return <p className="text-muted">Loading users…</p>;

  const adminCount = users.filter((u) => u.role === "admin").length;
  const inactiveCount = users.filter((u) => !u.isActive).length;

  return (
    <div className="panel">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold">Registered users</h2>
        <span className="status status-live">
          {users.length} total · {adminCount} admin{adminCount === 1 ? "" : "s"} · {inactiveCount} inactive
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="table-base">
          <thead>
            <tr>
              <th>Business</th>
              <th>Contact</th>
              <th>Email</th>
              <th>Joined</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => {
              const isMe = u.id === me?.id;
              return (
                <tr key={u.id} className={u.isActive ? undefined : "opacity-60"}>
                  <td>{u.businessName}</td>
                  <td>{u.contactName}</td>
                  <td>{u.email}</td>
                  <td>{new Date(u.createdAt).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" })}</td>
                  <td>
                    <span className={`status ${u.role === "admin" ? "status-live" : "status-pending"}`}>{u.role === "admin" ? "Admin" : "Buyer"}</span>
                  </td>
                  <td>
                    <span className={`status ${u.isActive ? "status-live" : "status-pending"}`}>{u.isActive ? "Active" : "Inactive"}</span>
                  </td>
                  <td>
                    {isMe ? (
                      <span className="text-sm text-muted">You</span> // can't change your own account
                    ) : (
                      <div className="flex flex-wrap gap-2">
                        {u.role === "admin" ? (
                          <button className="btn btn-small btn-dark" disabled={busyId === u.id} onClick={() => updateUser(u, { role: "buyer" }, "is now a buyer.")}>
                            Remove admin
                          </button>
                        ) : (
                          <button className="btn btn-small" disabled={busyId === u.id} onClick={() => updateUser(u, { role: "admin" }, "is now an admin.")}>
                            Make admin
                          </button>
                        )}
                        {u.isActive ? (
                          <button className="btn btn-small btn-dark" disabled={busyId === u.id} onClick={() => updateUser(u, { isActive: false }, "was deactivated and can no longer log in.")}>
                            Deactivate
                          </button>
                        ) : (
                          <button className="btn btn-small" disabled={busyId === u.id} onClick={() => updateUser(u, { isActive: true }, "was reactivated.")}>
                            Reactivate
                          </button>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="form-message text-ink" aria-live="polite">
        {message}
      </p>
      <p className="text-sm text-muted">
        Deactivating an account keeps its orders and history but blocks login, and any session they already have stops working on its next request. You can reactivate it at any time.
      </p>
    </div>
  );
}

export default function UsersPage() {
  return (
    <RequireAuth role="admin">
      <PageIntro eyebrow="OPERATIONS (ADMIN)" title="Who&apos;s on the platform.">
        See everyone who has registered and grant or remove admin access, or deactivate accounts.
      </PageIntro>
      <UsersTable />
    </RequireAuth>
  );
}