// POST /api/auth/register { businessName, contactName, email, password }
// creates a normal buyer account
import { prisma } from "@/lib/prisma";
import { hashPassword, signToken, publicUserSelect } from "@/lib/auth";
import { ok, fail, parseBody } from "@/lib/http";
import { registerSchema } from "@/lib/validation";

export async function POST (req: Request) {
    const { data, error } = await parseBody(req, registerSchema);
    if (error) return error;

    // emails must be unique
    const existing = await prisma.user.findUnique({ where: { email: data.email } });
    if (existing) return fail("An account with that email already exists", 409);

    // we dont take role by request, everyone starts as a buyer
    const user = await prisma.user.create({
        data: {
            businessName: data.businessName,
            contactName: data.contactName,
            email: data.email,
            passwordHash: await hashPassword(data.password),
        },
        select: publicUserSelect,
    });

    return ok({ token: await signToken(user.id), user }, 201);
}