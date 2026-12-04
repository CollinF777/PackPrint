// /api/orders
// GET -> logged-in users order history
// POST -> place a new order (needs login)
import { Prisma } from "@prisma/client";
// db client instance below, prisma utilities and types above
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { ok, fail, parseBody } from "@/lib/http";
import { orderSchema } from "@/lib/validation";

export async function GET(req: Request) {
    const auth = await requireUser(req);
    if (auth.error) return auth.error;

    // only this users orders with the newest first with their items and each items supplier
    const orders = await prisma.order.findMany({
        where: { userId: auth.user.id },
        orderBy: { createdAt: "desc" },
        include: { items: { include: { supplier: { select: { name: true } } } } },
    });

    return ok({
        orders: orders.map((o) => ({
            id: o.id,
            createdAt: o.createdAt,
            total: Number(o.total),
            status: o.status,
            // distinct supplier names 
            suppliers: [...new Set(o.items.map((i) => i.supplier.name))],
            items: o.items.map((i) => ({ name: i.productName, quantity: i.quantity })),
        })),
    });
}

export async function POST(req: Request) {
    // you must be logged in to buy
    const auth = await requireUser(req);
    if (auth.error) return auth.error;
    
    // validate the shipping details and cart 
    const { data, error } = await parseBody(req, orderSchema);
    if (error) return error;

    // merge duplicate skus (same item in the cart twice) into one line.
    const quantities = new Map<string, number>();
    for (const item of data.items) {
        quantities.set(item.sku, (quantities.get(item.sku) ?? 0) + item.quantity);
    }

    // look up products in the database, dont trust price from the browser
    const products = await prisma.product.findMany({
        where: { sku: { in: [...quantities.keys()] } },
    });
    if (products.length !== quantities.size) {
        return fail("One of the items in your cart is no longer available.", 400);
    }

    // calculate the total with decimal math since floats cause rounding errors
    let total = new Prisma.Decimal(0);
    for (const p of products) {
        // ! just is saying the number wont be null
        total = total.add(p.price.mul(quantities.get(p.sku)!));
    }

    // create the order and items in one transaction, if one isnt made then neither is
    const order = await prisma.order.create({
        data: {
            userId: auth.user.id,
            total,
            buyerBusiness: data.business,
            contact: data.contact,
            email: data.email,
            phone: data.phone,
            address: data.address,
            city: data.city,
            zip: data.zip,
            notes: data.notes,
            items: {
                create: products.map((p) => ({
                    productId: p.id,
                    supplierId: p.supplierId,
                    productName: p.name, // we copy this in case the product name changes later
                    unitPrice: p.price,
                    quantity: quantities.get(p.sku)!,
                })),
            },
        },
        select: { id: true, total: true },
    });

    return ok({ orderId: order.id, total: Number(order.total) }, 201);
}