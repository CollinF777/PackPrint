// POST /api/account/deactivate (needs login) = logged in user deactivates their own account
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { ok, fail } from "@/lib/http";

export async function POST(req: Request) {
    const auth = await requireUser(req);
    if (auth.error) return auth.error;

    // dont let an admin deactivate their account as they could lead to a lockout
    if (auth.user.role === "admin") {
        return fail("Admins can't be deactivated here. Ask another admin to remove admin access first.", 403);
    }

    await prisma.user.update({ where: { id: auth.user.id }, data: { isActive: false } });
    return ok({ deactivated: true });
}