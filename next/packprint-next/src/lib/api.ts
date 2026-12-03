// browser side helper for calling our api routes

const TOKEN_KEY = "packprint_token";

export const tokenStore = {
    // if the typeof window is undefiend that means its executing on the server so return undefined otherwise get token
    get: () => (typeof window === "undefined" ? null : localStorage.getItem(TOKEN_KEY)),
    set: (token: string) => localStorage.setItem(TOKEN_KEY, token),
    clear: () => localStorage.removeItem(TOKEN_KEY),
};

// thrown when the server answers with an error status
export class ApiError extends Error {
    constructor(message: string, public status: number) {
        super(message);
    }
}

export async function api<T>(path: string, options: { method?: string; body?: unknown } = {}): Promise<T> {
    const token = tokenStore.get();
    const res = await fetch(path, {
        method: options.method ?? (options.body ? "POST" : "GET"),
        headers: {
            ...(options.body ? { "Content-Type": "application/json" } : {}),
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: options.body ? JSON.stringify(options.body) : undefined,
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new ApiError(data.error ?? "Something went wrong.", res.status);
    return data as T; // as t just means return it as type specified (doesnt actually check, just assumes)
}

// shared formatting helpers
export const money = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export const orderNumber = (id: number) => `PP-${1000 + id}`;