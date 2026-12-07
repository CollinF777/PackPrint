/*
/api/admin/users (admin only)
GET = list all users
PATCH = change a user's role
*/
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { ok, fail, parseBody } from "@/lib/http";
import { updateUserSchema } from "@/lib/validation";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
    const auth = await requireAdmin(req);
    if (auth.error) return auth.error;

    const rows = await prisma.user.findMany({
        orderBy: { createdAt: "desc" },
        select: {
            id: true,
            businessName: true,
            contactName: true,
            email: true,
            role: true,
            isActive: true,
            createdAt: true,
            _count: { select: { orders: true } } // how many orders the user has placed
        },
    });

    return ok({
        users: rows.map(({ _count, ...u }) => ({ ...u, orderCount: _count.orders })),
    });
}

export async function PATCH(req: Request) {
    const auth = await requireAdmin(req);
    if (auth.error) return auth.error;

    const { data, error } = await parseBody(req, updateUserSchema);
    if (error) return error;

    // you cant change your own role for safety purposes
    if (data.userId === auth.user.id) {
        return fail("You cannot change your own role", 400);
    }

    const target = await prisma.user.findUnique({
        where: { id: data.userId }, select: { id: true }
    });
    if (!target) return fail("User not found", 404);

    const user = await prisma.user.update({
        where: { id: data.userId },
        // only update the fields that were actually sent
        data: { 
            ...(data.role !== undefined && { role: data.role }),
            ...(data.isActive !== undefined && { isActive: data.isActive }),
        },
        select: { id: true, role: true, isActive: true }
    });

    return ok({ user });
}