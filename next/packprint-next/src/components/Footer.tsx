// site footer, same as php version
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="mt-auto border-t border-line bg-paper">
            <div className="container-page grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                    <p className="mb-2 text-lg font-bold">
                        Pack<span className="text-red">Print</span>
                    </p>
                    <p className="text-sm text-muted">Business printing and packaging, brought together.</p>
                </div>
                <div className="flex flex-col gap-1 text-sm">
                    <strong>Explore</strong>
                    <Link href="/products">Product catalog</Link>
                    <Link href="/suppliers">Supplier directory</Link>
                    <Link href="/orders">Order tracking</Link>
                </div>
                <div className="flex flex-col gap-1 text-sm">
                    <strong>Workspace</strong>
                    <Link href="/account">My Account</Link>
                    <Link href="/cart">Shopping Cart</Link>
                </div>
                <div className="text-sm text-muted">
                    <strong className="text-ink">Prototype note</strong>
                    <p>Concept website only. Product details, supplier names, prices, and sync statuses are purely illustrative.</p>
                </div>
            </div>
            <div className="container-page flex justify-between border-t border-line py-4 text-xs text-muted">
                <span>© 2026 PackPrint concept</span>
                <span>Designed for recurring B2B purchasing</span>
            </div>
        </footer>
    );
}