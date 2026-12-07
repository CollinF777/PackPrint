// server only auth helpers like password hashing and jwt. A better version would use something like better auth but time crunch
import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { prisma } from "@/lib/prisma";
import { fail } from "@/lib/http";

export function hashPassword(password: string) {
    return bcrypt.hash(password, 10);
}

export function verifyPassword(password: string, hash: string) {
    return bcrypt.compare(password, hash);
}

function secretKey() {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        throw new Error("JWT_SECRET is not defined in .env");
    }
    return new TextEncoder().encode(secret);
}

// the token only stores the user id that way if anyone gets promoted/demoted that effect immediately takes place since role is a fresh read
export async function signToken(userId: number) {
    return new SignJWT({})
        .setProtectedHeader({ alg: "HS256" })
        .setSubject(String(userId))
        .setIssuedAt()
        .setExpirationTime("1d")
        .sign(secretKey());
}

// this function figures out which user is making the request from the JWT in the authorization header
async function userIdFromRequest(req: Request): Promise<number | null> {
    const header = req.headers.get("authorization") ?? "";
    if (!header.startsWith("Bearer ")) return null;
    try {
        const { payload } = await jwtVerify(header.slice(7), secretKey(), { algorithms: ["HS256"] });
        const id = Number(payload.sub);
        return Number.isInteger(id) ? id: null;
    } catch { // bad signature or expired or malformed or smth else idk man
        return null;
    }
}

// below is all the guards used for our api routes

// what we are willing to send back about a user 
export const publicUserSelect = {
    id: true,
    businessName: true,
    contactName: true,
    email: true,
    role: true,
} as const;

// returns logged in user if they have a valid token
export async function getAuthUser(req: Request) {
    const id = await userIdFromRequest(req);
    if (!id) return null;
    // select makes it only return the fields we are okay with sharing
    return prisma.user.findUnique({ where: { id }, select: { ...publicUserSelect, isActive: true } });
}

// used inside routes to require a logged in user
export async function requireUser(req: Request) {
    const user = await getAuthUser(req);
    if (!user || !user.isActive ) return { user: null, error: fail("Please log in to continue.", 401) } as const;
    return { user, error: null } as const;
}

// same as above but for stuff that requires an admin
export async function requireAdmin(req: Request) { 
    const result = await requireUser(req);
    if (result.error) return result;
    if (result.user.role !== "admin") {
        return { user: null, error: fail("Admin access required.", 403) } as const;
    }
    return result;
}