// zod schemas, the rules every API request body needs to past (the browser checks things too but the server should never trust that)
import { z } from "zod";

// new zod needs .pipe to put the cleaned up version in the email validator 
const email = z.string().trim().toLowerCase().pipe(z.email({ message: "Please enter a valid email address." }));

export const registerSchema = z.object({
    businessName: z.string().trim().min(1, "Business name is required.").max(100),
    contactName: z.string().trim().min(1, "Contact name is required.").max(100),
    email,
    password: z.string().min(8, "Password must be at least 8 characters.").max(72), // 72 since bcrypt ignores anything greater than 72 bytes
});

export const loginSchema = z.object({
    email,
    password: z.string().min(1, "Password is required."),
});

export const orderSchema = z.object({
    business: z.string().trim().min(1, "Business name is required.").max(100),
    contact: z.string().trim().min(1, "Contact name is required.").max(100),
    email,
    phone: z.string().trim().max(30).default(""),
    address: z.string().trim().min(1, "Shipping address is required.").max(150),
    city: z.string().trim().min(1, "City is required.").max(80),
    zip: z.string().trim().min(4, "ZIP / postal code is required.").max(20),
    notes: z.string().trim().max(1000).default(""),
    // cart items, only the product sku and quantity, prices are looked up on the server.
    items: z
        .array(
            z.object({
                sku: z.string().min(1).max(30),
                quantity: z.number().int().min(1, "Quantity must be at least 1.").max(10000),
            })
        )
        .min(1, "Your cart is empty."),
});

// make a new type OrderInput based on the orderSchema
export type OrderInput = z.infer<typeof orderSchema>;

// for when admin changes a user's role or activates/deactivates them
export const updateUserSchema = z.object({
    userId: z.number().int().positive(),
    role: z.enum(["buyer", "admin"]).optional(),
    isActive: z.boolean().optional()
})
.refine((d) => d.role !== undefined || d.isActive !== undefined, { message: "Nothing to update." });