// shapes of the JSON our API returns, shared by the pages
export type Role = "buyer" | "admin";

export type User = {
    id: number;
    businessName: string;
    contactName: string;
    email: string;
    role: Role;
};

export type Product = {
    id: number;
    sku: string;
    name: string;
    description: string;
    category: "shipping" | "labels" | "print";
    price: number;
    unit: string;
    image: string;
    imageAlt: string;
    supplier: string;
};

export type OrderRow = {
    id: number;
    createdAt: string;
    total: number;
    status: "received" | "in_production" | "awaiting_dispatch" | "delivered";
    suppliers: string[];
    items: { name: string; quantity: number }[];
};

export const categoryLabels: Record<Product["category"], string> = {
    shipping: "Shipping boxes",
    labels: "Labels & stickers",
    print: "Business print",
};

export const statusLabels: Record<OrderRow["status"], { label: string; className: string }> = {
  received: { label: "Received", className: "status-pending" },
  in_production: { label: "In production", className: "status-pending" },
  awaiting_dispatch: { label: "Awaiting dispatch", className: "status-pending" },
  delivered: { label: "Delivered", className: "status-live" },
};

export type AdminUser = User & { createdAt: string; orderCount: number; isActive: boolean };