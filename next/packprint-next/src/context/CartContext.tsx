"use client";
import { createContext, useCallback, useContext, useEffect, useState } from "react";

export type CartItem = {
    sku: string;
    name: string;
    price: number;
    quantity: number;
};

type CartState = {
    items: CartItem[];
    count: number; // total number of items
    subtotal: number;
    add: (item: Omit<CartItem, "quantity">) => void;
    setQuantity: (sku: string, quantity: number) => void;
    remove: (sku: string) => void;
    clear: () => void;
};

const CART_KEY = "packprint_cart";
const CartContext = createContext<CartState | null>(null);


export function CartProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);
    const [loaded, setLoaded] = useState(false); // dont overwrite saved cart before weve read it

    // load once on startup (this needs to be an effect and not during render since localstorage doesnt exist on the server)
    useEffect(() => {
        // below is just a result of an annoying error
        /* eslint-disable react-hooks/set-state-in-effect */
        try {
            const saved = JSON.parse(localStorage.getItem(CART_KEY) ?? "[]");
            if (Array.isArray(saved)) setItems(saved); 
        } catch {
            // corrupted cart data just start empty
        }
        setLoaded(true);
        /* eslint-enable react-hooks/set-state-in-effect */
    }, []);

    // svae every change
    useEffect(() => {
        if (loaded) localStorage.setItem(CART_KEY, JSON.stringify(items));
    }, [items, loaded]);

    const add: CartState["add"] = useCallback((item) => {
        setItems((prev) => {
            const existing = prev.find((i) => i.sku === item.sku);
            // if its in the cart then increase count otherwise add it to a new line
            if (existing) return prev.map((i) => (i.sku === item.sku ? { ...i,  quantity: i.quantity + 1 } :  i));
            return [...prev, { ...item, quantity: 1 }];
        });
    }, []);

    const setQuantity = useCallback((sku: string, quantity: number) => {
        setItems((prev) =>
            quantity < 1 ? prev.filter((i) => i.sku !== sku) : prev.map((i) => i.sku === sku ? { ...i, quantity } : i)
        );
    }, []);

    const remove = useCallback((sku: string) => setItems((prev) => prev.filter((i) => i.sku !== sku)), []);
    const clear = useCallback(() => setItems([]), []);

    const count = items.reduce((n, i) => n + i.quantity, 0);
    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);

    return (
        <CartContext.Provider value={{ items, count, subtotal, add, setQuantity, remove, clear }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error("useCart must be used insde a <CartProvider>");
    return ctx;
}

