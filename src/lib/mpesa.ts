/**
 * Safaricom M-Pesa Daraja helpers for STK push ("Lipa na M-Pesa Online"):
 * request fields, the callback Safaricom posts back, and learner-friendly
 * messages for result codes. Pure functions only; the network calls live in
 * mpesa-client.ts.
 * Docs: https://developer.safaricom.co.ke/APIs/MpesaExpressSimulate
 */

import { normalizeKenyanPhone } from "@/lib/enrollments";

export type StkResult = {
  checkoutRequestId: string;
  merchantRequestId: string;
  /** 0 means the learner paid */
  resultCode: number;
  resultDesc: string;
  amount?: number;
  receiptNumber?: string;
};

/** Outcome of asking Daraja about a prompt that has not called back yet. */
export type StkQueryOutcome =
  | { state: "pending" }
  | { state: "done"; resultCode: number; resultDesc: string };

/** Daraja timestamps are Kenyan local time (UTC+3, no daylight saving) as YYYYMMDDHHmmss. */
export function getDarajaTimestamp(date = new Date()) {
  const nairobi = new Date(date.getTime() + 3 * 60 * 60 * 1000);
  return nairobi.toISOString().replace(/[-:T]/g, "").slice(0, 14);
}

/** The STK password is base64(shortcode + passkey + timestamp). */
export function getStkPassword(shortcode: string, passkey: string, timestamp: string) {
  return Buffer.from(`${shortcode}${passkey}${timestamp}`).toString("base64");
}

/** 0712 345 678 → 254712345678, the format Daraja expects. */
export function toDarajaPhone(input: string) {
  return normalizeKenyanPhone(input)?.slice(1) ?? null;
}

/** Daraja allows 12 characters, so ZH-261116-K7Q4 is sent as ZH261116K7Q4. */
export function toAccountReference(reference: string) {
  return reference.replaceAll("-", "").slice(0, 12);
}

type CallbackItem = { Name?: string; Value?: string | number };

/** Reads the body Safaricom posts to the callback URL; null if it is not an STK callback. */
export function parseStkCallback(body: unknown): StkResult | null {
  const callback = (body as { Body?: { stkCallback?: Record<string, unknown> } } | null)?.Body?.stkCallback;
  if (!callback) return null;

  const checkoutRequestId = callback.CheckoutRequestID;
  const merchantRequestId = callback.MerchantRequestID;
  const resultCode = Number(callback.ResultCode);
  if (typeof checkoutRequestId !== "string" || typeof merchantRequestId !== "string" || Number.isNaN(resultCode)) {
    return null;
  }

  const items = (callback.CallbackMetadata as { Item?: CallbackItem[] } | undefined)?.Item ?? [];
  const value = (name: string) => items.find((item) => item.Name === name)?.Value;
  const amount = value("Amount");
  const receipt = value("MpesaReceiptNumber");

  return {
    checkoutRequestId,
    merchantRequestId,
    resultCode,
    resultDesc: String(callback.ResultDesc ?? ""),
    amount: amount === undefined ? undefined : Number(amount),
    receiptNumber: receipt === undefined ? undefined : String(receipt),
  };
}

/**
 * Reads an STK query response. While the learner is still entering their PIN,
 * Daraja answers with an error ("The transaction is being processed"), so any
 * error counts as pending; the callback or a later query settles it.
 */
export function parseStkQueryResponse(body: unknown): StkQueryOutcome {
  const data = body as { ResultCode?: string | number; ResultDesc?: string; errorCode?: string } | null;
  if (!data || data.errorCode || data.ResultCode === undefined) return { state: "pending" };
  const resultCode = Number(data.ResultCode);
  if (Number.isNaN(resultCode)) return { state: "pending" };
  return { state: "done", resultCode, resultDesc: String(data.ResultDesc ?? "") };
}

const resultMessages: Record<number, string> = {
  1: "Your M-Pesa balance was not enough for this payment.",
  1019: "The M-Pesa prompt expired before it was answered.",
  1032: "The M-Pesa prompt was cancelled on your phone.",
  1037: "We couldn't reach your phone. Check it is on and has network, then try again.",
  2001: "The M-Pesa PIN entered was wrong.",
};

/** What to tell the learner when a payment does not go through. */
export function describeStkResult(resultCode: number) {
  return resultMessages[resultCode] ?? "M-Pesa didn't complete the payment.";
}
