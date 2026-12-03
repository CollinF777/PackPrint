// GET /api/admin/sync (needs adminlogin) -> data for sync dashboard (still simulated as no real suppliers yet)
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { ok } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
    const auth = await requireAdmin(req);
    if (auth.error) return auth.error;

    const [supplierCount, productCount ] = await Promise.all([
        prisma.supplier.count(),
        prisma.product.count(),
    ]);

    return ok({
        stats: { supplierCount, productCount },
        // demo rows, later these would come from a real sync log table
        partners: [
            { name: "Northstar Packaging", inbound: "Catalog, inventory", outbound: "Purchase orders", lastActivity: "10:42 AM", status: "live" },
            { name: "BrightMark Print", inbound: "Pricing, catalog", outbound: "Order requests", lastActivity: "10:37 AM", status: "live" },
            { name: "Paper & Press Co.", inbound: "Catalog update", outbound: "Purchase orders", lastActivity: "Yesterday", status: "pending" },
        ],
    });
}