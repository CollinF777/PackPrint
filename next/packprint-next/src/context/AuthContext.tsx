"use client";
// keep track of who is logged in and shares it with every page using react context
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { api, tokenStore } from "@/lib/api";
import type { User } from "@/lib/types";

type AuthState = {
    user: User | null;
    loading: boolean;
    login: (email: string, password: string) => Promise<void>;
    register: (input: { businessName: string; contactName: string; email: string; password: string }) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    // restore the session when the site first loads
    useEffect(() => {
        // no saved token meants theres nothing to check, otherwise ask the server who the token belongs to
        const check = tokenStore.get() ? api<{ user: User }>("/api/auth/me") : Promise.resolve(null);
        check
            .then((res) => setUser(res ? res.user : null))
            .catch(() => tokenStore.clear()) // token expired or invalid
            .finally(() => setLoading(false));
    }, []);

    const login = useCallback(async (email: string, password: string) => {
        const res = await api<{ token: string; user: User }>("/api/auth/login", { body: { email, password } });
        tokenStore.set(res.token);
        setUser(res.user);
    }, []);

    const register = useCallback(async (input: Parameters<AuthState["register"]>[0]) => {
        const res = await api<{ token: string; user: User }>("/api/auth/register", { body: input });
        tokenStore.set(res.token);
        setUser(res.user);
    }, []);

    const logout = useCallback(() => {
        tokenStore.clear();
        setUser(null);
    }, []);

    return <AuthContext.Provider value={{ user, loading, login, register, logout }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
    return ctx;
}