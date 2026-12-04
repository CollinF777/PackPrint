import Link from "next/link";
import PageIntro from "@/components/PageIntro";

const suppliers = [
  { initial: "N", color: "bg-yellow", name: "Northstar Packaging", live: true, text: "Shipping boxes, mailers, protective packaging, and shipping supplies.", tags: ["Packaging", "Recycled options", "Bulk orders"] },
  { initial: "B", color: "bg-red text-white", name: "BrightMark Print", live: true, text: "Custom labels, product stickers, rolls, and branded packaging accents.", tags: ["Labels", "Custom artwork", "Repeat orders"] },
  { initial: "P", color: "bg-ink text-white", name: "Paper & Press Co.", live: false, text: "Business cards, postcards, flyers, inserts, and marketing print.", tags: ["Commercial print", "Marketing", "Short runs"] },
];

export default function SuppliersPage() {
  return (
    <>
      <PageIntro eyebrow="SUPPLIER DIRECTORY" title="One marketplace. Multiple partners.">
        Compare example suppliers by speciality and integration status. A production version could sync supplier catalog and order data through APIs.
      </PageIntro>

      <div className="space-y-4">
        {suppliers.map((s) => (
          <article key={s.name} className="panel flex flex-wrap items-center gap-5">
            <div className={`grid h-14 w-14 place-items-center rounded-xl text-2xl font-bold ${s.color}`}>{s.initial}</div>
            <div className="min-w-64 flex-1">
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="text-xl font-bold">{s.name}</h2>
                <span className={`status ${s.live ? "status-live" : "status-pending"}`}>
                  {s.live ? "API connected · demo" : "Sync pending · demo"}
                </span>
              </div>
              <p className="text-muted">{s.text}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <span key={t} className="pill bg-paper">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <Link href="/products" className="text-link">
              View products →
            </Link>
          </article>
        ))}
      </div>

      <div className="notice">
        <strong>Illustrative suppliers:</strong> The supplier names and connection states are fictional examples for the prototype.
      </div>
    </>
  );
}