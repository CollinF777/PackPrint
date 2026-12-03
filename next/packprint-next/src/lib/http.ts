// tiny helpers so every API route can return consistent JSON responses
import { NextResponse } from "next/server";
// zod checks whether incoming data matches a schema aka follows the rules defined in the schema
import type { ZodType } from "zod";

// success response helper
export function ok<T>(data: T, status = 200) {
    // first arg is the data being returned, second is an options object with the HTTP status code
    return NextResponse.json(data, { status });
}

// failure response helper
export function fail(message: string, status=400) {
    return NextResponse.json({ error: message }, { status });
}

// reads the JSON body and validates it with a zod schema
export async function parseBody<T>(req: Request, schema: ZodType<T>) {
    // unknown is just a way to keep typescript happy when we dont have a variable assigned yet
    let raw: unknown;
    try {
        raw = await req.json();
    } catch {
        return { data: null, error: fail("Request body must be valid JSON.") } as const; // as const makes this read only
    }
    // safeParse checks the data against the schema without throwing an error
    const result = schema.safeParse(raw);
    if (!result.success) {
        // show the first problem in plain language ex. "Password must be at least 8 characters"
        return { data: null, error: fail(result.error.issues[0]?.message ?? "Invalid input.") } as const;
    }
    return { data: result.data, error: null } as const;
}