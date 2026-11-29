-- CreateTable
CREATE TABLE "Review" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "author" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "rating" INTEGER NOT NULL DEFAULT 5,
    "occasion" TEXT,
    "isPublished" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Order" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "orderNumber" TEXT NOT NULL,
    "customerId" INTEGER NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "subtotal" REAL NOT NULL,
    "shipping" REAL NOT NULL DEFAULT 0,
    "total" REAL NOT NULL,
    "deliveryName" TEXT NOT NULL,
    "deliveryEmail" TEXT NOT NULL,
    "deliveryPhone" TEXT NOT NULL,
    "deliveryAddress" TEXT,
    "deliveryCity" TEXT NOT NULL DEFAULT 'Madrid',
    "deliveryZip" TEXT,
    "deliveryNotes" TEXT,
    "deliveryMethod" TEXT NOT NULL DEFAULT 'PICKUP',
    "eventDate" DATETIME,
    "adminNotes" TEXT,
    "paymentMethod" TEXT NOT NULL DEFAULT 'STRIPE',
    "paymentStatus" TEXT NOT NULL DEFAULT 'PENDING',
    "stripeSessionId" TEXT,
    "paidAt" DATETIME,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Order_customerId_fkey" FOREIGN KEY ("customerId") REFERENCES "Customer" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Order" ("createdAt", "customerId", "deliveryAddress", "deliveryCity", "deliveryEmail", "deliveryName", "deliveryNotes", "deliveryPhone", "deliveryZip", "eventDate", "id", "orderNumber", "paidAt", "paymentMethod", "paymentStatus", "shipping", "status", "stripeSessionId", "subtotal", "total", "updatedAt") SELECT "createdAt", "customerId", "deliveryAddress", "deliveryCity", "deliveryEmail", "deliveryName", "deliveryNotes", "deliveryPhone", "deliveryZip", "eventDate", "id", "orderNumber", "paidAt", "paymentMethod", "paymentStatus", "shipping", "status", "stripeSessionId", "subtotal", "total", "updatedAt" FROM "Order";
DROP TABLE "Order";
ALTER TABLE "new_Order" RENAME TO "Order";
CREATE UNIQUE INDEX "Order_orderNumber_key" ON "Order"("orderNumber");
CREATE UNIQUE INDEX "Order_stripeSessionId_key" ON "Order"("stripeSessionId");
CREATE INDEX "Order_customerId_idx" ON "Order"("customerId");
CREATE INDEX "Order_status_idx" ON "Order"("status");
CREATE INDEX "Order_orderNumber_idx" ON "Order"("orderNumber");
CREATE TABLE "new_Product" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "basePrice" REAL NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "isFeatured" BOOLEAN NOT NULL DEFAULT false,
    "badge" TEXT,
    "ingredients" TEXT,
    "allergens" TEXT,
    "photo" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "bgColor" TEXT,
    "accentColor" TEXT,
    "hashtags" TEXT,
    "rating" REAL NOT NULL DEFAULT 5.0,
    "reviewCount" INTEGER NOT NULL DEFAULT 0,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);
INSERT INTO "new_Product" ("accentColor", "badge", "basePrice", "bgColor", "category", "createdAt", "description", "hashtags", "id", "isActive", "isFeatured", "name", "rating", "reviewCount", "slug", "updatedAt") SELECT "accentColor", "badge", "basePrice", "bgColor", "category", "createdAt", "description", "hashtags", "id", "isActive", "isFeatured", "name", "rating", "reviewCount", "slug", "updatedAt" FROM "Product";
DROP TABLE "Product";
ALTER TABLE "new_Product" RENAME TO "Product";
CREATE UNIQUE INDEX "Product_slug_key" ON "Product"("slug");
CREATE INDEX "Product_category_isActive_idx" ON "Product"("category", "isActive");
CREATE INDEX "Product_isFeatured_idx" ON "Product"("isFeatured");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE INDEX "Review_isPublished_idx" ON "Review"("isPublished");
