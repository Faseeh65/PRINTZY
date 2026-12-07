import { createServerFn } from "@tanstack/react-start";
import { createQuoteRequest, type CreateQuoteInput } from "@/lib/db";
import { products } from "@/data/products";

export const submitQuoteServerFn = createServerFn({ method: "POST" })
  .validator((data: CreateQuoteInput) => data)
  .handler(async ({ data }) => {
    let clientIp: string | undefined;
    try {
      const { getRequestHeader } = await import("@tanstack/react-start/server");
      clientIp =
        getRequestHeader("cf-connecting-ip") ||
        getRequestHeader("x-forwarded-for")?.split(",")[0]?.trim();
    } catch {
      // Outside active HTTP request context
    }
    const savedLead = await createQuoteRequest(data, clientIp);
    try {
      const { sendQuoteEmails } = await import("@/lib/email.server");
      const productTitle =
        products.find((item) => item.slug === data.product_id)?.title || "custom packaging";
      await sendQuoteEmails({
        name: savedLead.customer_name,
        email: savedLead.email,
        business: savedLead.business_name,
        phone: savedLead.phone,
        product: productTitle,
        quantity: savedLead.quantity,
        details: savedLead.details,
      });
    } catch (emailError) {
      console.error("[submitQuoteServerFn] Quote email processing failed.", {
        errorName: emailError instanceof Error ? emailError.name : "UnknownError",
      });
    }
    return savedLead;
  });
