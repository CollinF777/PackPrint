"use client";
// Login page. After a successful login we send the user back to the page they came from (the `?next=` value RequireAuth added), or to the home page.
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import PageIntro from "@/components/PageIntro";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const form = new FormData(e.currentTarget);
    try {
      await login(String(form.get("email")), String(form.get("password")));
      // Only follow `next` if it is a path on this site (prevents redirecting to other websites).
      const next = new URLSearchParams(window.location.search).get("next");
      router.push(next && next.startsWith("/") && !next.startsWith("//") ? next : "/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Login failed.");
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <PageIntro eyebrow="WELCOME BACK" title="Log in" />
      <form onSubmit={onSubmit} className="panel space-y-4">
        <label className="block">
          Email address
          <input name="email" type="email" required autoComplete="email" className="field mt-1" />
        </label>
        <label className="block">
          Password
          <input name="password" type="password" required autoComplete="current-password" className="field mt-1" />
        </label>
        <button className="btn btn-full" disabled={busy}>
          {busy ? "Logging in…" : "Log in"}
        </button>
        <p className="form-message text-red" role="alert">
          {error}
        </p>
        <p className="text-sm text-muted">
          New to PackPrint?{" "}
          <Link href="/register" className="text-link text-ink">
            Create an account
          </Link>
        </p>
      </form>
    </div>
  );
}