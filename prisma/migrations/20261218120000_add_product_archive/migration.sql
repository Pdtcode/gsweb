-- Products removed in the POS Admin (restorable). The Product row is kept.
CREATE TABLE "ProductArchive" (
    "id" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "scope" TEXT NOT NULL,
    "snapshot" JSONB NOT NULL,
    "archivedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "archivedBy" TEXT,
    "restoredAt" TIMESTAMP(3),
    "restoredBy" TEXT,

    CONSTRAINT "ProductArchive_pkey" PRIMARY KEY ("id"),
    CONSTRAINT "ProductArchive_scope_check" CHECK ("scope" IN ('pos', 'everywhere'))
);

CREATE INDEX "ProductArchive_productId_restoredAt_idx" ON "ProductArchive"("productId", "restoredAt");

-- At most one open (not restored) entry per product, so two removes can't race
CREATE UNIQUE INDEX "ProductArchive_one_open_per_product" ON "ProductArchive"("productId") WHERE "restoredAt" IS NULL;

ALTER TABLE "ProductArchive" ADD CONSTRAINT "ProductArchive_productId_fkey"
    FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE CASCADE ON UPDATE CASCADE;
