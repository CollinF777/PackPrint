// GET /api/auth/me (bearer token) -> { user }
// The front end calls this on a page load to turn a saved token back into a user
import { requireUser } from "@/lib/auth";
import { ok } from "@/lib/http";

export async function GET (req: Request) {
    const auth = await requireUser(req);
    if (auth.error) return auth.error;
    return ok({ user: auth.user });
}