// GET /api/products -> { products: [...] }
import { prisma } from "@/lib/prisma";
import { ok } from "@/lib/http";

// always read fresh data from the db (basically no caching)
export const dynamic = "force-dynamic";

export async function GET() {
    // fetch all products from the database, including their supplier names
    const rows = await prisma.product.findMany({
        include: { supplier: { select: { name: true } } },
        orderBy: { id: "asc" },
    });

    // map the database rows to the product format expected by the client
    const products = rows.map((p) => ({
        id: p.id,
        sku: p.sku,
        name: p.name,
        description: p.description,
        category: p.category,
        price: Number(p.price), // prisma returns it as a decimal object so we just make it a number
        unit: p.unit,
        image: p.image,
        imageAlt: p.imageAlt,
        supplier: p.supplier.name,
    }));

    return ok({ products });
}