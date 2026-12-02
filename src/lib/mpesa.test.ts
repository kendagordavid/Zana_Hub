import { describe, expect, it } from "vitest";
import {
  describeStkResult,
  getDarajaTimestamp,
  getStkPassword,
  parseStkCallback,
  parseStkQueryResponse,
  toAccountReference,
  toDarajaPhone,
} from "./mpesa";

describe("request fields", () => {
  it("uses Nairobi time for the timestamp", () => {
    expect(getDarajaTimestamp(new Date("2026-11-24T21:30:05Z"))).toBe("20261125003005");
  });

  it("builds the password from shortcode, passkey and timestamp", () => {
    expect(getStkPassword("174379", "key", "20261125003005")).toBe(
      Buffer.from("174379key20261125003005").toString("base64"),
    );
  });

  it("formats phones and references the way Daraja wants", () => {
    expect(toDarajaPhone("0712 345 678")).toBe("254712345678");
    expect(toDarajaPhone("12345")).toBeNull();
    expect(toAccountReference("ZH-261116-K7Q4")).toBe("ZH261116K7Q4");
  });
});

describe("parseStkCallback", () => {
  it("reads a successful payment", () => {
    const body = {
      Body: {
        stkCallback: {
          MerchantRequestID: "29115-34620561-1",
          CheckoutRequestID: "ws_CO_191220191020363925",
          ResultCode: 0,
          ResultDesc: "The service request is processed successfully.",
          CallbackMetadata: {
            Item: [
              { Name: "Amount", Value: 25000.0 },
              { Name: "MpesaReceiptNumber", Value: "NLJ7RT61SV" },
              { Name: "TransactionDate", Value: 20191219102115 },
              { Name: "PhoneNumber", Value: 254708374149 },
            ],
          },
        },
      },
    };
    expect(parseStkCallback(body)).toEqual({
      checkoutRequestId: "ws_CO_191220191020363925",
      merchantRequestId: "29115-34620561-1",
      resultCode: 0,
      resultDesc: "The service request is processed successfully.",
      amount: 25000,
      receiptNumber: "NLJ7RT61SV",
    });
  });

  it("reads a cancelled prompt, which has no metadata", () => {
    const result = parseStkCallback({
      Body: {
        stkCallback: {
          MerchantRequestID: "m",
          CheckoutRequestID: "c",
          ResultCode: 1032,
          ResultDesc: "Request cancelled by user",
        },
      },
    });
    expect(result?.resultCode).toBe(1032);
    expect(result?.amount).toBeUndefined();
  });

  it("rejects anything else", () => {
    expect(parseStkCallback(null)).toBeNull();
    expect(parseStkCallback({ Body: {} })).toBeNull();
    expect(parseStkCallback({ Body: { stkCallback: { ResultCode: 0 } } })).toBeNull();
  });
});

describe("parseStkQueryResponse", () => {
  it("treats 'still processing' errors as pending", () => {
    expect(
      parseStkQueryResponse({ errorCode: "500.001.1001", errorMessage: "The transaction is being processed" }),
    ).toEqual({ state: "pending" });
  });

  it("reads a finished prompt", () => {
    expect(parseStkQueryResponse({ ResponseCode: "0", ResultCode: "1032", ResultDesc: "Request cancelled by user" })).toEqual({
      state: "done",
      resultCode: 1032,
      resultDesc: "Request cancelled by user",
    });
  });
});

describe("describeStkResult", () => {
  it("explains common failures and falls back to a general message", () => {
    expect(describeStkResult(1032)).toMatch(/cancelled/);
    expect(describeStkResult(424242)).toBe("M-Pesa didn't complete the payment.");
  });
});
