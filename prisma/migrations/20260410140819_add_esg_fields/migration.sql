-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Product" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "name" TEXT NOT NULL,
    "sku" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "brandId" TEXT NOT NULL,
    "basePrice" REAL NOT NULL,
    "weightLbs" REAL NOT NULL DEFAULT 1.5,
    "imageUrl" TEXT NOT NULL,
    CONSTRAINT "Product_brandId_fkey" FOREIGN KEY ("brandId") REFERENCES "Brand" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_Product" ("basePrice", "brandId", "category", "id", "imageUrl", "name", "sku") SELECT "basePrice", "brandId", "category", "id", "imageUrl", "name", "sku" FROM "Product";
DROP TABLE "Product";
ALTER TABLE "new_Product" RENAME TO "Product";
CREATE UNIQUE INDEX "Product_sku_key" ON "Product"("sku");
CREATE TABLE "new_SubsidyEvent" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "campaignId" TEXT NOT NULL,
    "storeId" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "originalPrice" REAL NOT NULL,
    "discountedPrice" REAL NOT NULL,
    "subsidyAmount" REAL NOT NULL,
    "transactionFee" REAL NOT NULL,
    "triggerReason" TEXT NOT NULL,
    "esgWasteSavedLbs" REAL NOT NULL DEFAULT 0,
    "status" TEXT NOT NULL DEFAULT 'pending',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "SubsidyEvent_campaignId_fkey" FOREIGN KEY ("campaignId") REFERENCES "Campaign" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "SubsidyEvent_storeId_fkey" FOREIGN KEY ("storeId") REFERENCES "Store" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);
INSERT INTO "new_SubsidyEvent" ("campaignId", "createdAt", "discountedPrice", "id", "originalPrice", "productId", "status", "storeId", "subsidyAmount", "transactionFee", "triggerReason") SELECT "campaignId", "createdAt", "discountedPrice", "id", "originalPrice", "productId", "status", "storeId", "subsidyAmount", "transactionFee", "triggerReason" FROM "SubsidyEvent";
DROP TABLE "SubsidyEvent";
ALTER TABLE "new_SubsidyEvent" RENAME TO "SubsidyEvent";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
