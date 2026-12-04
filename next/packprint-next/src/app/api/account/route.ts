// GET /api/account (needs login) -> profile details and purchasing stats
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { ok } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
    const auth = await requireUser(req);
    if (auth.error) return auth.error;
    const userId = auth.user.id;

    const [totals, supplierGroups] = await Promise.all([
        // number of orders and total spend
        prisma.order.aggregate({ where: { userId }, _count: true, _sum: { total: true } }),
        // one row per distinct supplier this user has bought from
        prisma.orderItem.groupBy({ by: ["supplierId"], where: { order: { userId } } }),
    ]);

    return ok({
        user: auth.user,
        stats: {
            orderCount: totals._count,
            supplierCount: supplierGroups.length,
            totalSpent: Number(totals._sum.total ?? 0),
        }
    })
}