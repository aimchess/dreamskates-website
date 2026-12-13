import { NextResponse } from "next/server";
import Stripe from "stripe";
import { CartItem } from "@/lib/types/product";
import { createOrder } from "@/lib/orders-store";
import { sendResendEmail, escapeHtml } from "@/lib/resend";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { items, customer, subtotal, shipping, total } = body as {
      items: CartItem[];
      customer: {
        name: string;
        email: string;
        phone: string;
        address: string;
        postalCode: string;
        unitNumber?: string;
        deliveryNotes?: string;
      };
      subtotal: number;
      shipping: number;
      total: number;
    };

    if (!items || items.length === 0) {
      return NextResponse.json({ error: "No items in cart" }, { status: 400 });
    }

    const isTrial = items.some(
      (item) =>
        item.id?.includes("trial") ||
        item.productId?.includes("trial") ||
        item.name?.toLowerCase().includes("trial")
    );

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
    const stripeKey = process.env.STRIPE_SECRET_KEY;

    // Check if live/test Stripe Secret Key or Restricted Key is provided
    if (
      stripeKey &&
      !stripeKey.includes("placeholder") &&
      (stripeKey.startsWith("sk_") || stripeKey.startsWith("rk_"))
    ) {
      const stripe = new Stripe(stripeKey, {
        apiVersion: "2024-11-20.acacia" as any,
      });

      // Map cart items to Stripe line_items
      const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = items.map((item) => {
        const descriptionParts = [
          item.selectedSize ? `Size: ${item.selectedSize}` : "",
          item.selectedColor ? `Color: ${item.selectedColor}` : "",
        ].filter(Boolean);

        return {
          price_data: {
            currency: "sgd",
            product_data: {
              name: item.name,
              description: descriptionParts.length > 0 ? descriptionParts.join(" | ") : (isTrial ? "DreamSkates 1-Hour Trial Lesson (Jurong Lake Gardens)" : "DreamSkates Pro Equipment"),
              images: item.image?.startsWith("http") ? [item.image] : undefined,
            },
            unit_amount: Math.round(item.price * 100), // SGD in cents
          },
          quantity: item.quantity,
        };
      });

      // Add shipping fee if applicable (only for physical goods)
      if (shipping > 0) {
        lineItems.push({
          price_data: {
            currency: "sgd",
            product_data: {
              name: "Islandwide Courier Delivery (Singapore)",
              description: "Tracked next 1-2 business day delivery",
            },
            unit_amount: Math.round(shipping * 100),
          },
          quantity: 1,
        });
      }

      const orderRef = `DS-ORD-${Math.floor(100000 + Math.random() * 900000)}`;

      const session = await (stripe.checkout.sessions.create as any)({
        payment_method_types: ["card"],
        mode: "payment",
        line_items: lineItems,
        customer_email: customer?.email || undefined,
        client_reference_id: orderRef,
        metadata: {
          customerName: customer?.name || "",
          customerPhone: customer?.phone || "",
          shippingAddress: `${customer?.address || ""} ${customer?.unitNumber || ""}, Singapore ${customer?.postalCode || ""}`,
          isTrial: isTrial ? "true" : "false",
        },
        success_url: `${appUrl}/shop/success?session_id={CHECKOUT_SESSION_ID}&order_id=${orderRef}${isTrial ? "&type=trial" : ""}`,
        cancel_url: `${appUrl}/checkout?canceled=true`,
      });

      // Persist order in database/orders store
      try {
        await createOrder({
          id: orderRef,
          customerName: customer?.name || "Customer",
          email: customer?.email || "",
          phone: customer?.phone || "",
          address: customer?.address || "",
          postalCode: customer?.postalCode || "",
          unitNumber: customer?.unitNumber || "",
          items,
          subtotal,
          shipping,
          total,
          status: "Pending",
          paymentMethod: "stripe",
          stripeSessionId: session.id,
        });
      } catch (saveErr) {
        console.error("Failed to save order to store during Stripe checkout:", saveErr);
      }

      const itemsListHtml = items
        .map(
          (i) =>
            `<li>${escapeHtml(i.name)} × ${i.quantity} — S$ ${(i.price * i.quantity).toFixed(2)}</li>`
        )
        .join("");

      await sendResendEmail({
        subject: `New ${isTrial ? "Trial Booking" : "Order"} Checkout: ${customer?.name || "Customer"} (S$ ${Number(total || 0).toFixed(2)})`,
        replyTo: customer?.email || undefined,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
            <div style="background: #0f172a; color: #ffffff; padding: 20px 24px;">
              <h2 style="margin: 0; font-size: 18px;">New Checkout Initiated — DreamSkates Academy</h2>
            </div>
            <div style="padding: 24px; color: #1e293b; font-size: 14px; line-height: 1.6;">
              <p><strong>Customer:</strong> ${escapeHtml(customer?.name || "Customer")}</p>
              <p><strong>Email:</strong> ${escapeHtml(customer?.email || "N/A")}</p>
              <p><strong>Phone:</strong> ${escapeHtml(customer?.phone || "N/A")}</p>
              <p><strong>Total:</strong> S$ ${Number(total || 0).toFixed(2)}</p>
              <p><strong>Items:</strong></p>
              <ul>${itemsListHtml}</ul>
            </div>
          </div>
        `,
      });

      return NextResponse.json({
        url: session.url,
        sessionId: session.id,
        isLiveStripe: true,
      });
    }

    // SIMULATED STRIPE TEST MODE (When secret key is not configured)
    const simulatedOrderId = `DS-ORD-${Math.floor(100000 + Math.random() * 900000)}`;

    try {
      await createOrder({
        id: simulatedOrderId,
        customerName: customer?.name || "Customer",
        email: customer?.email || "",
        phone: customer?.phone || "",
        address: customer?.address || "",
        postalCode: customer?.postalCode || "",
        unitNumber: customer?.unitNumber || "",
        items,
        subtotal,
        shipping,
        total,
        status: "Paid",
        paymentMethod: "test",
      });
    } catch (saveErr) {
      console.error("Failed to save simulated order:", saveErr);
    }

    const itemsListHtml = items
      .map(
        (i) =>
          `<li>${escapeHtml(i.name)} × ${i.quantity} — S$ ${(i.price * i.quantity).toFixed(2)}</li>`
      )
      .join("");

    await sendResendEmail({
      subject: `New ${isTrial ? "Trial Booking" : "Order"} (${simulatedOrderId}): ${customer?.name || "Customer"}`,
      replyTo: customer?.email || undefined,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
          <div style="background: #0f172a; color: #ffffff; padding: 20px 24px;">
            <h2 style="margin: 0; font-size: 18px;">New Order / Booking (${escapeHtml(simulatedOrderId)})</h2>
          </div>
          <div style="padding: 24px; color: #1e293b; font-size: 14px; line-height: 1.6;">
            <p><strong>Customer:</strong> ${escapeHtml(customer?.name || "Customer")}</p>
            <p><strong>Email:</strong> ${escapeHtml(customer?.email || "N/A")}</p>
            <p><strong>Phone:</strong> ${escapeHtml(customer?.phone || "N/A")}</p>
            <p><strong>Total:</strong> S$ ${Number(total || 0).toFixed(2)}</p>
            <p><strong>Items:</strong></p>
            <ul>${itemsListHtml}</ul>
          </div>
        </div>
      `,
    });
    
    return NextResponse.json({
      url: `${appUrl}/shop/success?order_id=${simulatedOrderId}&simulated=true${isTrial ? "&type=trial" : ""}`,
      orderId: simulatedOrderId,
      isLiveStripe: false,
      message: "Stripe test order created. Add STRIPE_SECRET_KEY in .env to activate live Stripe Checkout.",
    });

  } catch (error: any) {
    console.error("Stripe Checkout error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to initiate Stripe checkout" },
      { status: 500 }
    );
  }
}
