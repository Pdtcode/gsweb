-- POS sign-in with passkeys (lib/pos/passkeys.ts)
CREATE TABLE "PosPasskey" (
    "id" TEXT NOT NULL,
    "credentialId" TEXT NOT NULL,
    "publicKey" BYTEA NOT NULL,
    "counter" INTEGER NOT NULL DEFAULT 0,
    "transports" TEXT[],
    "personKey" TEXT NOT NULL,
    "personName" TEXT NOT NULL,
    "deviceLabel" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "createdBy" TEXT,
    "lastUsedAt" TIMESTAMP(3),
    "revokedAt" TIMESTAMP(3),
    "revokedBy" TEXT,

    CONSTRAINT "PosPasskey_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "PosPasskey_credentialId_key" ON "PosPasskey"("credentialId");
CREATE INDEX "PosPasskey_personKey_idx" ON "PosPasskey"("personKey");

CREATE TABLE "PosPasskeyInvite" (
    "id" TEXT NOT NULL,
    "tokenHash" TEXT NOT NULL,
    "personKey" TEXT NOT NULL,
    "personName" TEXT NOT NULL,
    "createdBy" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "expiresAt" TIMESTAMP(3) NOT NULL,
    "challenge" TEXT,
    "usedAt" TIMESTAMP(3),

    CONSTRAINT "PosPasskeyInvite_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "PosPasskeyInvite_tokenHash_key" ON "PosPasskeyInvite"("tokenHash");
