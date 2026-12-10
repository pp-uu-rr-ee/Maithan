import { NextResponse } from "next/server";

// Email sending (Resend) is connected in Step 4 of the plan, once the account exists.
// Until then the form shows its error message and the phone number.
export async function POST() {
  return NextResponse.json({ ok: false, error: "not_configured" }, { status: 503 });
}
