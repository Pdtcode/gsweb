-- Failed POS PIN tries, shared by every server (lib/pos/login-guard.ts)
CREATE TABLE "PosLoginGuard" (
    "key" TEXT NOT NULL,
    "failures" INTEGER NOT NULL DEFAULT 0,
    "windowStart" TIMESTAMP(3) NOT NULL,
    "lockedUntil" TIMESTAMP(3),

    CONSTRAINT "PosLoginGuard_pkey" PRIMARY KEY ("key")
);
