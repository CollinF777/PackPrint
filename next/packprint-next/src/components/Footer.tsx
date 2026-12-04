// site footer, same as php version
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link className="brand brand-footer" href="/">
            <span className="brand-mark">P</span>
            <span>
              Pack<span className="brand-accent">Print</span>
            </span>
          </Link>
          <p>Business printing and packaging, brought together.</p>
        </div>
        <div>
          <strong>Explore</strong>
          <Link href="/products">Product catalog</Link>
          <Link href="/suppliers">Supplier directory</Link>
          <Link href="/orders">Order tracking</Link>
        </div>
        <div>
          <strong>Workspace</strong>
          <Link href="/account">Customer account</Link>
          <Link href="/cart">Shopping cart</Link>
        </div>
        <div className="footer-note">
          <strong>Prototype note</strong>
          <p>Concept website only. Product details, supplier names, prices, and sync statuses are purely illustrative.</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 PackPrint concept</span>
        <span>Designed for recurring B2B purchasing</span>
      </div>
    </footer>
  );
}
