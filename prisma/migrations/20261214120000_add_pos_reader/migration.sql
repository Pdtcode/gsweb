-- POS card-reader sales: the Stripe reader asked to take the payment, and the
-- card_present PaymentIntent it is collecting. Kept apart from
-- stripePaymentIntentId, which is only set once the sale is paid (a declined
-- tap must not look like a failed web payment to the Stripe webhook).
ALTER TABLE "Order" ADD COLUMN "posReaderId" TEXT;
ALTER TABLE "Order" ADD COLUMN "posReaderPaymentIntentId" TEXT;
CREATE UNIQUE INDEX "Order_posReaderPaymentIntentId_key" ON "Order"("posReaderPaymentIntentId");
