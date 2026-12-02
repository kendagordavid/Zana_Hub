import "server-only";

import { timingSafeEqual } from "node:crypto";
import {
  getDarajaTimestamp,
  getStkPassword,
  parseStkQueryResponse,
  toAccountReference,
  toDarajaPhone,
  type StkQueryOutcome,
} from "@/lib/mpesa";

type MpesaConfig = {
  baseUrl: string;
  consumerKey: string;
  consumerSecret: string;
  shortcode: string;
  passkey: string;
  /** Paybill number, or the till number for Buy Goods */
  partyB: string;
  transactionType: "CustomerPayBillOnline" | "CustomerBuyGoodsOnline";
  callbackUrl: string;
  callbackSecret: string;
};

export class MpesaError extends Error {}

function readConfig(): MpesaConfig | null {
  const env = process.env;
  const required = [
    env.MPESA_CONSUMER_KEY,
    env.MPESA_CONSUMER_SECRET,
    env.MPESA_SHORTCODE,
    env.MPESA_PASSKEY,
    env.MPESA_CALLBACK_BASE_URL,
    env.MPESA_CALLBACK_SECRET,
  ];
  if (required.some((value) => !value)) return null;

  const till = env.MPESA_TILL_NUMBER;
  const callbackSecret = env.MPESA_CALLBACK_SECRET!;
  return {
    baseUrl: env.MPESA_ENVIRONMENT === "production" ? "https://api.safaricom.co.ke" : "https://sandbox.safaricom.co.ke",
    consumerKey: env.MPESA_CONSUMER_KEY!,
    consumerSecret: env.MPESA_CONSUMER_SECRET!,
    shortcode: env.MPESA_SHORTCODE!,
    passkey: env.MPESA_PASSKEY!,
    partyB: till || env.MPESA_SHORTCODE!,
    transactionType: till ? "CustomerBuyGoodsOnline" : "CustomerPayBillOnline",
    // Daraja rejects callback URLs containing words like "mpesa", hence the neutral path
    callbackUrl: `${env.MPESA_CALLBACK_BASE_URL!.replace(/\/$/, "")}/api/payments/stk-callback/${callbackSecret}`,
    callbackSecret,
  };
}

/**
 * Without Daraja credentials, local development simulates M-Pesa so the
 * registration flow can be tried end to end. Production refuses to run without them.
 */
function getConfig() {
  const config = readConfig();
  if (!config && process.env.NODE_ENV === "production") {
    throw new MpesaError("M-Pesa is not configured. Set the MPESA_* variables listed in .env.example.");
  }
  return config;
}

export function isMpesaSimulated() {
  return readConfig() === null && process.env.NODE_ENV !== "production";
}

/** Checks the secret in the callback URL, so only Safaricom (who was given it) can confirm payments. */
export function isValidCallbackToken(token: string) {
  const expected = readConfig()?.callbackSecret;
  if (!expected) return false;
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

let cachedToken: { value: string; expiresAt: number } | null = null;

async function getAccessToken(config: MpesaConfig) {
  if (cachedToken && cachedToken.expiresAt > Date.now() + 60_000) return cachedToken.value;

  const credentials = Buffer.from(`${config.consumerKey}:${config.consumerSecret}`).toString("base64");
  const response = await fetch(`${config.baseUrl}/oauth/v1/generate?grant_type=client_credentials`, {
    headers: { Authorization: `Basic ${credentials}` },
    cache: "no-store",
  });
  if (!response.ok) throw new MpesaError(`Daraja token request failed (${response.status})`);

  const data = (await response.json()) as { access_token: string; expires_in: string };
  cachedToken = { value: data.access_token, expiresAt: Date.now() + Number(data.expires_in) * 1000 };
  return cachedToken.value;
}

async function darajaPost(config: MpesaConfig, path: string, body: Record<string, unknown>) {
  const response = await fetch(`${config.baseUrl}${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${await getAccessToken(config)}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });
  return { ok: response.ok, status: response.status, data: await response.json().catch(() => null) };
}

function credentialsFor(config: MpesaConfig) {
  const timestamp = getDarajaTimestamp();
  return {
    BusinessShortCode: config.shortcode,
    Password: getStkPassword(config.shortcode, config.passkey, timestamp),
    Timestamp: timestamp,
  };
}

/* Simulated prompts encode their outcome in the id: numbers ending in 000 cancel, others pay after a few seconds */
const SIMULATED_DELAY_MS = 6_000;

function simulateStkPush(phone: string) {
  const outcome = phone.endsWith("000") ? "cancel" : "pay";
  const id = `sim_${Date.now()}_${outcome}_${Math.random().toString(36).slice(2, 8)}`;
  return { checkoutRequestId: id, merchantRequestId: id, customerMessage: "Simulated M-Pesa prompt sent" };
}

function simulateStkQuery(checkoutRequestId: string): StkQueryOutcome {
  const [, sentAt, outcome] = checkoutRequestId.split("_");
  if (Date.now() - Number(sentAt) < SIMULATED_DELAY_MS) return { state: "pending" };
  return outcome === "cancel"
    ? { state: "done", resultCode: 1032, resultDesc: "Request cancelled by user" }
    : { state: "done", resultCode: 0, resultDesc: "The service request is processed successfully." };
}

/** Sends the "enter your M-Pesa PIN" prompt to the learner's phone. */
export async function requestStkPush(input: { phone: string; amount: number; reference: string; description: string }) {
  const phone = toDarajaPhone(input.phone);
  if (!phone) throw new MpesaError("Not a Kenyan mobile number");

  const config = getConfig();
  if (!config) return simulateStkPush(phone);

  const { ok, status, data } = await darajaPost(config, "/mpesa/stkpush/v1/processrequest", {
    ...credentialsFor(config),
    TransactionType: config.transactionType,
    Amount: Math.round(input.amount),
    PartyA: phone,
    PartyB: config.partyB,
    PhoneNumber: phone,
    CallBackURL: config.callbackUrl,
    AccountReference: toAccountReference(input.reference),
    TransactionDesc: input.description.slice(0, 13),
  });

  if (!ok || data?.ResponseCode !== "0") {
    throw new MpesaError(`STK push rejected (${status}): ${data?.errorMessage ?? data?.ResponseDescription ?? "no details"}`);
  }
  return {
    checkoutRequestId: String(data.CheckoutRequestID),
    merchantRequestId: String(data.MerchantRequestID),
    customerMessage: String(data.CustomerMessage ?? ""),
  };
}

/** Asks Daraja how a prompt ended, for when the callback is late or cannot reach us (e.g. on localhost). */
export async function queryStkPush(checkoutRequestId: string): Promise<StkQueryOutcome> {
  const config = getConfig();
  if (!config) return simulateStkQuery(checkoutRequestId);

  const { data } = await darajaPost(config, "/mpesa/stkpushquery/v1/query", {
    ...credentialsFor(config),
    CheckoutRequestID: checkoutRequestId,
  });
  return parseStkQueryResponse(data);
}
