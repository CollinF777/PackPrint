"use client";
// Sign-up page. Creates a buyer account and logs the user in right away.
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import PageIntro from "@/components/PageIntro";

export default function RegisterPage() {
  const { register } = useAuth();
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = new FormData(e.currentTarget);

    // Quick client-side check so the person gets instant feedback (the server checks again).
    if (form.get("password") !== form.get("confirm")) {
      setError("Passwords do not match.");
      return;
    }

    setBusy(true);
    try {
      await register({
        businessName: String(form.get("businessName")),
        contactName: String(form.get("contactName")),
        email: String(form.get("email")),
        password: String(form.get("password")),
      });
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create the account.");
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <PageIntro eyebrow="GET STARTED" title="Create your account" />
      <form onSubmit={onSubmit} className="panel space-y-4">
        <label className="block">
          Business name
          <input name="businessName" required maxLength={100} className="field mt-1" />
        </label>
        <label className="block">
          Contact name
          <input name="contactName" required maxLength={100} className="field mt-1" />
        </label>
        <label className="block">
          Email address
          <input name="email" type="email" required autoComplete="email" className="field mt-1" />
        </label>
        <label className="block">
          Password (at least 8 characters)
          <input name="password" type="password" required minLength={8} maxLength={72} autoComplete="new-password" className="field mt-1" />
        </label>
        <label className="block">
          Confirm password
          <input name="confirm" type="password" required autoComplete="new-password" className="field mt-1" />
        </label>
        <button className="btn btn-full" disabled={busy}>
          {busy ? "Creating account…" : "Create account"}
        </button>
        <p className="form-message text-red" role="alert">
          {error}
        </p>
        <p className="text-sm text-muted">
          Already have an account?{" "}
          <Link href="/login" className="text-link text-ink">
            Log in
          </Link>
        </p>
      </form>
    </div>
  );
}