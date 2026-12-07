// script to fill db with demo suppliers and products from original PHP version plus one admin user
import { PrismaClient } from '@prisma/client';
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
    // suppliers
    const supplierNames = ["Northstar Packaging", "BrightMark Print", "Paper & Press Co."];
    // record is just a typescript hashmap, : just means this is the type of variable
    const suppliers: Record<string, number> = {};
    for (const name of supplierNames) {
        // upsert is just update or insert
        const s = await prisma.supplier.upsert({ where: { name }, update : {}, create: { name }});
        suppliers[name] = s.id;
    }

    // products 
    const products = [
        { sku: "box", name: "Shipping Box", description: "Durable everyday shipper for small business orders.", category: "shipping", price: 1.2, unit: "unit", image: "cardboard-boxes.jpg", imageAlt: "Cardboard shipping boxes stacked on top of each other", supplier: "Northstar Packaging" },
        { sku: "labels", name: "Custom Roll Labels", description: "Branded labels for your products and packaging.", category: "labels", price: 0.08, unit: "label", image: "roll-labels.jpg", imageAlt: "Roll of labels, blank", supplier: "BrightMark Print" },
        { sku: "cards", name: "Business Cards", description: "Clean, professional cards for your team and events.", category: "print", price: 18, unit: "250", image: "business-cards.jpg", imageAlt: "Stack of business cards", supplier: "Paper & Press Co." },
        { sku: "mailer", name: "Recycled Padded Mailer", description: "Lightweight protection for small, non-fragile goods.", category: "shipping", price: 0.72, unit: "unit", image: "padded-mailer.jpg", imageAlt: "Image of a plain padded mailer", supplier: "Northstar Packaging" },
        { sku: "postcards", name: "Marketing Postcards", description: "Colorful printed pieces for promotions and inserts", category: "print", price: 32, unit: "100", image: "marketing-postcards.jpg", imageAlt: "Image of different, unique marketing postcards", supplier: "Paper & Press Co." },
    ] as const; // as const just lets typescript know to treat the values as literal read only values

    for (const { supplier, ...p } of products) {
        await prisma.product.upsert({
            where: { sku: p.sku },
            update: {},
            create: { ...p, supplierId: suppliers[supplier] }
        })
    }

    // admin user
    const email = process.env.SEED_ADMIN_EMAIL;
    const password = process.env.SEED_ADMIN_PASSWORD;
    if (!email || !password) {
        console.log("Skipping admin: set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD in .env");
    } else {
        await prisma.user.upsert({
            where: { email: email.toLowerCase() },
            update: { role: "admin", isActive: true }, // this make sure the account stays as an admin if seed is run again
            create: {
                email: email.toLowerCase(),
                businessName: "PackPrint",
                contactName: "Site Admin",
                passwordHash: await bcrypt.hash(password, 10),
                role: "admin"
            },
        });
        console.log(`Admin user created: ${email})}`);
    }

    console.log("Seed complete.");
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(() => prisma.$disconnect());