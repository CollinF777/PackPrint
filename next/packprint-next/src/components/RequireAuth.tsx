"use client"
/*
This component exists just to enforce authentication for certain pages.
<RequireAuth> means someone must be logged in
<RequireAuth role="admin"> means someone must be logged in and be an admin
This is only controlling what is shown by the browser, actual protection comes from the API routes so this cant be bypassed to read data
*/
import { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Role } from "@/lib/types";

export default function RequireAuth({ role, children } : { role?: Role; children: React.ReactNode }) {
    const { user, loading } = useAuth();
    const router = useRouter();
    const pathname = usePathname();

    // not logged in means go to login
    useEffect(() => {
        if (!loading && !user) router.replace(`/login?next=${encodeURIComponent(pathname)}`);
    }, [loading, user, router, pathname]);

    if (loading || !user) return <p className="py-20 text-center text-muted">Loading...</p>
    
    // logged in but the wrong role
    if (role && user.role !== role) {
        return (
            <div className="panel mx-auto my-16 max-w-lg text-center">
                <h1 className="h2 mb-2">Admins only</h1>
                <p className="mb-4 text-muted">Your account doesn&apos;t have access to this page.</p>
                <Link href="/" className="btn">
                    Back to home
                </Link>
            </div>
        );
    }

    return <>{children}</>;
}