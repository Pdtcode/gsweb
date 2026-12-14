import { describe, expect, it } from "vitest";

import { generateOrderConfirmationEmail } from "@/lib/email-templates/order-confirmation";

const order = {
  orderId: "o1",
  orderNumber: "GS-1",
  customerEmail: "sam@example.com",
  customerName: "Sam",
  total: 84,
  items: [{ name: "Hoodie", quantity: 1, price: 80, variantInfo: "Size: M" }],
  deliveryMethod: "shipping",
  pickupLocationName: null,
  shippingAddress: "1 Main St",
  shippingApartment: null,
  shippingCity: "Houston",
  shippingState: "TX",
  shippingZipCode: "77002",
  shippingCountry: "US",
  paymentIntentId: "pi_1",
  serviceFee: { baseAmount: 4, discount: 0, finalAmount: 4 },
  createdAt: "2026-12-14T18:00:00Z",
};

describe("order emails", () => {
  it("confirms a web order", () => {
    const email = generateOrderConfirmationEmail(order);

    expect(email.subject).toBe("Order Confirmation - GS-1 | GrailSeekers");
    expect(email.html).toContain("Order Confirmed!");
  });

  it("is a receipt for a sale made in person, not an order being processed", () => {
    const email = generateOrderConfirmationEmail({ ...order, orderNumber: "POS-1", deliveryMethod: "inperson", customerName: "there" });

    expect(email.subject).toBe("Your receipt - POS-1 | GrailSeekers");
    for (const body of [email.html, email.text]) {
      expect(body).toContain("Thanks for shopping with us");
      expect(body).not.toContain("begin processing");
      expect(body).toContain("Hoodie");
      expect(body).toContain("$84.00");
    }
  });
});
