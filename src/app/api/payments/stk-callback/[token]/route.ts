import { getEnrollmentStore } from "@/lib/enrollment-store";
import { parseStkCallback } from "@/lib/mpesa";
import { isValidCallbackToken } from "@/lib/mpesa-client";

type Context = { params: Promise<{ token: string }> };

/**
 * Safaricom posts the result of every M-Pesa prompt here. The secret token in
 * the path is only known to Safaricom (it is in the CallBackURL we send), and
 * only prompts we created, for the exact amount requested, unlock a course.
 */
export async function POST(request: Request, { params }: Context) {
  const { token } = await params;
  if (!isValidCallbackToken(token)) return new Response("Not found", { status: 404 });

  const result = parseStkCallback(await request.json().catch(() => null));
  if (!result) return Response.json({ ResultCode: 1, ResultDesc: "Not an STK callback" }, { status: 400 });

  const store = await getEnrollmentStore();
  const payment = await store.getMpesaPayment(result.checkoutRequestId);
  if (payment) {
    const paid = result.resultCode === 0 && result.amount === payment.amount;
    if (result.resultCode === 0 && !paid) {
      console.error(
        `M-Pesa amount mismatch on ${payment.checkoutRequestId}: expected ${payment.amount}, received ${result.amount}`,
      );
    }
    await store.settleMpesaPayment(result.checkoutRequestId, {
      paid,
      resultCode: result.resultCode,
      resultDesc: result.resultDesc,
      receiptNumber: result.receiptNumber,
    });
  }

  // Acknowledge, so Safaricom does not keep retrying
  return Response.json({ ResultCode: 0, ResultDesc: "Accepted" });
}
