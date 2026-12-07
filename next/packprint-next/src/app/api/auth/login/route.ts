// POST /api/auth/login { email, password } -> { token, user }
import { prisma } from "@/lib/prisma";
import { verifyPassword, signToken, publicUserSelect } from "@/lib/auth";
import { ok, fail, parseBody } from "@/lib/http";
import { loginSchema } from "@/lib/validation";

export async function POST(req: Request) {
    const { data, error } = await parseBody(req, loginSchema);
    if (error) return error;

    // we actually have to select the hash here so this is the one time we do it
    const found = await prisma.user.findUnique({
        where: { email: data.email },
        select: { ...publicUserSelect, passwordHash: true, isActive: true },
    });

    if (!found || !(await verifyPassword(data.password, found.passwordHash))) {
        return fail("Invalid email or password", 401);
    }

    if (!found.isActive) {
        return fail("This account has been deactivated. Please contact an admin.", 403);
    }

    // reply with only public fields
    const user = { id: found.id, businessName: found.businessName, contactName: found.contactName, email: found.email, role: found.role};
    return ok({ token: await signToken(user.id), user });
}