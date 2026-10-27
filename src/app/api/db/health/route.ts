import { NextResponse } from "next/server";
import { checkDatabaseConnection } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const ok = await checkDatabaseConnection();
    if (!ok) {
      return NextResponse.json(
        { status: "error", message: "Unexpected database response" },
        { status: 503 },
      );
    }
    return NextResponse.json({ status: "ok", database: "connected" });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Database connection failed";
    return NextResponse.json({ status: "error", message }, { status: 503 });
  }
}
