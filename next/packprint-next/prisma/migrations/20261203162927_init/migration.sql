-- CreateEnum
CREATE TYPE "Role" AS ENUM ('buyer', 'admin');

-- CreateEnum
CREATE TYPE "ProductCatgeory" AS ENUM ('shipping', 'labels', 'print');

-- CreateEnum
CREATE TYPE "OrderStatus" AS ENUM ('received', 'in_production', 'awaiting_dispatch', 'delivered');

-- CreateTable
CREATE TABLE "pp_users" (
    "id" SERIAL NOT NULL,
    "business_name" VARCHAR(100) NOT NULL,
    "contact_name" VARCHAR(100) NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "password_hash" VARCHAR(255) NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'buyer',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "pp_users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pp_suppliers" (
    "id" SERIAL NOT NULL,
    "name" VARCHAR(100) NOT NULL,

    CONSTRAINT "pp_suppliers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pp_products" (
    "id" SERIAL NOT NULL,
    "sku" VARCHAR(30) NOT NULL,
    "name" VARCHAR(100) NOT NULL,
    "description" VARCHAR(255) NOT NULL,
    "category" "ProductCatgeory" NOT NULL,
    "price" DECIMAL(10,2) NOT NULL,
    "unit" VARCHAR(30) NOT NULL,
    "image" VARCHAR(100) NOT NULL,
    "image_alt" VARCHAR(255) NOT NULL,
    "supplier_id" INTEGER NOT NULL,

    CONSTRAINT "pp_products_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pp_orders" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "total" DECIMAL(10,2) NOT NULL,
    "status" "OrderStatus" NOT NULL DEFAULT 'received',
    "buyer_business" VARCHAR(100) NOT NULL,
    "contact" VARCHAR(100) NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "phone" VARCHAR(30) NOT NULL DEFAULT '',
    "address" VARCHAR(150) NOT NULL,
    "city" VARCHAR(80) NOT NULL,
    "zip" VARCHAR(20) NOT NULL,
    "notes" VARCHAR(1000) NOT NULL DEFAULT '',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "pp_orders_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "pp_order_items" (
    "id" SERIAL NOT NULL,
    "order_id" INTEGER NOT NULL,
    "product_id" INTEGER NOT NULL,
    "supplier_id" INTEGER NOT NULL,
    "product_name" VARCHAR(100) NOT NULL,
    "unit_price" DECIMAL(10,2) NOT NULL,
    "quantity" INTEGER NOT NULL,

    CONSTRAINT "pp_order_items_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "pp_users_email_key" ON "pp_users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "pp_suppliers_name_key" ON "pp_suppliers"("name");

-- CreateIndex
CREATE UNIQUE INDEX "pp_products_sku_key" ON "pp_products"("sku");

-- AddForeignKey
ALTER TABLE "pp_products" ADD CONSTRAINT "pp_products_supplier_id_fkey" FOREIGN KEY ("supplier_id") REFERENCES "pp_suppliers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pp_orders" ADD CONSTRAINT "pp_orders_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "pp_users"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pp_order_items" ADD CONSTRAINT "pp_order_items_order_id_fkey" FOREIGN KEY ("order_id") REFERENCES "pp_orders"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pp_order_items" ADD CONSTRAINT "pp_order_items_product_id_fkey" FOREIGN KEY ("product_id") REFERENCES "pp_products"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "pp_order_items" ADD CONSTRAINT "pp_order_items_supplier_id_fkey" FOREIGN KEY ("supplier_id") REFERENCES "pp_suppliers"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
