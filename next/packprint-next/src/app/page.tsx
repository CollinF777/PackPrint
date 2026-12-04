import Link from "next/link";

const steps = [
  { n: "01", title: "Compare suppliers side by side", text: "Price, minimum order quantity, and lead time for the same spec, lined up in one table." },
  { n: "02", title: "Reorder in one click", text: "Last quarter's 5,000 mailers or this month's label run, ready to go again with the same supplier and spec." },
  { n: "03", title: "Stay in sync with suppliers", text: "Catalog, price, inventory, and fulfillment updates flow through supplier APIs, so you're not working from stale PDFs." },
];

const quotes = [
  { supplier: "Supplier A", unit: "$0.67", moq: "1,000", lead: "7 days", best: true },
  { supplier: "Supplier B", unit: "$0.71", moq: "1,000", lead: "5 days", best: false },
  { supplier: "Supplier C", unit: "$0.75", moq: "1,000", lead: "6 days", best: false },
];

export default function HomePage() {
  return (
    <div className="home">
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">PRINTING + PACKAGING FOR BUSINESS</p>
            <h1>
              <div className="font-bold">Everything your business needs to <span className="highlight">ship, sell, and stand out.</span></div>
            </h1>
            <p className="hero-lead">
              Compare trusted print and packaging suppliers, manage repeat orders, and keep your purchasing workflow in one place.
            </p>
            <div className="hero-actions">
              <Link className="button" href="/products">
                Browse Products <span>→</span>
              </Link>
              <Link className="text-link" href="/suppliers">
                Meet our suppliers
              </Link>
            </div>
            <div className="trust-row">
              <span>✓ Supplier comparison</span>
              <span>✓ Repeat-order ready</span>
              <span>✓ One simple workspace</span>
            </div>
          </div>

          {/* The hero drawing is pure CSS (see the .art-* rules in legacy.css or the php version) */}
          <div className="hero-art" role="img" aria-label="Illustration of a PackPrint shipping box with a business card and sticker">
            <div className="art-sun"></div>
            <div className="art-card">
              <span className="art-label">YOUR BRAND</span>
              <strong>
                MADE TO
                <br />
                MOVE.
              </strong>
            </div>
            <div className="art-box">
              <div className="box-top"></div>
              <div className="box-front"></div>
              <div className="box-side"></div>
              <div className="box-label">
                <span>
                  PACK
                  <br />
                  PRINT
                </span>
              </div>
            </div>
            <div className="art-paper"></div>
            <div className="art-sticker">
              READY
              <br />
              TO SHIP
            </div>
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section-heading">
          <div>
            <p className="eyebrow">A BETTER WAY TO BUY</p>
            <h2 className="font-bold">Made for the way businesses order</h2>
          </div>
          <Link className="text-link" href="/products">
            Browse all products →
          </Link>
        </div>
        <div className="how-grid">
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.n}>
                <span className="step-num">{s.n}</span>
                <div>
                  <h3 className="font-bold">{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="quote-sheet">
            <div className="quote-head">
              <span>5,000 x Mailer box, 9 x 6 x 3 in</span>
              <span className="quote-tag">Simple data</span>
            </div>
            <table>
              <thead>
                <tr>
                  <th>Supplier</th>
                  <th>Unit</th>
                  <th>MOQ</th>
                  <th>Lead time</th>
                </tr>
              </thead>
              <tbody>
                {quotes.map((q) => (
                  <tr key={q.supplier} className={q.best ? "best" : undefined}>
                    <td>
                      {q.supplier} {q.best && <em>Best price</em>}
                    </td>
                    <td>{q.unit}</td>
                    <td>{q.moq}</td>
                    <td>{q.lead}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section-soft">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">POPULAR CATEGORIES</p>
              <h2 className="font-bold">Start with the essentials</h2>
            </div>
          </div>
          <div className="category-grid">
            <Link className="category-card category-boxes" href="/products">
              <div className="illo illo-box"><i></i></div>
              <strong>Shipping boxes</strong>
              <span>Mailers, boxes, and custom sizes →</span>
            </Link>
            <Link className="category-card category-labels" href="/products">
              <div className="illo illo-label"><i></i></div>
              <strong>Labels &amp; stickers</strong>
              <span>Rolls and sheets →</span>
            </Link>
            <Link className="category-card category-print" href="/products">
              <div className="illo illo-print"><i></i><i></i></div>
              <strong>Business print</strong>
              <span>Cards, flyers, inserts →</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <p className="eyebrow">ONE WORKSPACE. MANY SUPPLIERS.</p>
            <h2 className="font-bold">Make your next order a little simpler.</h2>
          </div>
          <Link className="button button-dark" href="/register">
            Get started <span>→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}