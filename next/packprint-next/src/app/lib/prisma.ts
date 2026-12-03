// this code creates a single Prisma client instance and stores it on globalThis to avoid creating multiple instances in development
import { PrismaClient } from "@prisma/client";

/*
    scary code so big comment time
    globalThis is a reference the global object which lets us store values throughout the current runtime, with its main use between that it can survive between module imports within the same runtime
    this is useful in development because Next.js may re-import modules multiple times, and we want to reuse the same Prisma client instance to avoid creating multiple connections to the database
    as unknown as is just typescript type casting, it treats globalThis (the actual global object) as an unknown type and then the as { prisma?: PrismaClient } tells TypeScript to treat it as an object which might contain a PrismaClient property
    we do this because typescript does not know automatically that we've added a prisma property to the global object so this is just telling it that we have a global object that can contain the PrismaClient
    its prisma? because the object could have nothing in it the first time the app runs so there might not be a prisma client stored globally
*/
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

// if there is already a Prisma client stored globally, use it; otherwise, create a new one
export const prisma = globalForPrisma.prisma ?? new PrismaClient();

// if we are not in production, store the Prisma client globally so it can be reused between module imports, this is just cuz next does hot reloads on dev so we dont want a ton of clients
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;