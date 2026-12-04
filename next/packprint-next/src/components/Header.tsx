"use client";
/*
The header and nav component based on whos logged in
guest will go to log in / sign up
buyer to orders, my account
admin same as buyer and sync line
*/
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";

// a nav link that turns red when its active (matches the current page) outside of Header so it doesnt get recreated on every render
function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
    const pathname = usePathname();
    const active = pathname === href;
    return (
        <Link href={href} className={`font-bold hover:text-red ${active ? "text-red" : "text-ink"}`} aria-current={active ? "page" : undefined}>
            {children}
        </Link>
    );
}

export default function Header() {
    const { user, loading } = useAuth();
    const { count } = useCart();

    return (
        <header className="sticky top-0 z-20 border-b border-line bg-white/95 backdrop-blur">
            <div className="container-page flex flex-wrap items-center justify-between gap-3 py-3">
                <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-light">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-red text-white">P</span>
                    <span>Pack<span className="text-red">Print</span></span>
                </Link>

                <nav className="flex flex-wrap items-center gap-5 text-sm">
                    <NavLink href="/">Home</NavLink>
                    <NavLink href="/products">Products</NavLink>
                    <NavLink href="/suppliers">Suppliers</NavLink>
                    {user && <NavLink href="/orders">Orders</NavLink>}
                    {/* only logged in users can see the above and admins see the below */}
                    {user?.role === "admin" && <NavLink href="/sync">Sync</NavLink>}
                    <Link href="/cart" className="font-bold hover:text-red">
                        Cart <span className="ml-1 rounded-full bg-yellow px-2 py-0.5 text-xs">{count}</span>
                    </Link>

                    {/* wait for saved login check so buttons dont flicker */}
                    {!loading &&
                        (user ? (
                            <Link href="/account" className="btn btn-small">
                                My Account
                            </Link>
                        ) : (
                            <>
                                <Link href="/login" className="font-bold hover:text-red">
                                    Log In
                                </Link>
                                <Link href="/register" className="btn btn-small">
                                    Sign up
                                </Link>
                            </>
                    ))}
                </nav>
            </div>
        </header>
    );
}