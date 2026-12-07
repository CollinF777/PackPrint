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
    <header className="site-header">
      <div className="container nav-wrap">
        <Link className="brand" href="/">
          <span className="brand-mark">P</span>
          <span>
            Pack<span className="brand-accent">Print</span>
          </span>
        </Link>

        <nav className="primary-nav">
          <NavLink href="/">Home</NavLink>
          <NavLink href="/products">Products</NavLink>
          <NavLink href="/suppliers">Suppliers</NavLink>
          {user && <NavLink href="/orders">Orders</NavLink>}
          {/* Only admins even see this link. The page and API check the role again on their own. */}
          {user?.role === "admin" && <NavLink href="/sync">Sync</NavLink>}
          {user?.role === "admin" && <NavLink href="/users">Users</NavLink>}
          <Link className="nav-cart" href="/cart">
            Cart <span className="count">{count}</span>
          </Link>

          {/* Wait for the saved-login check so the buttons don't flicker. */}
          {!loading &&
            (user ? (
              <Link className="button button-small" href="/account">
                My Account
              </Link>
            ) : (
              <>
                <Link href="/login">Log in</Link>
                <Link className="button button-small" href="/register">
                  Sign up
                </Link>
              </>
            ))}
        </nav>
      </div>
    </header>
  );
}