-- POS staff accounts: who was signed in when each POS sale was made
ALTER TABLE "Order" ADD COLUMN "posSoldBy" TEXT;
