import { NextResponse } from "next/server";
import { ALL_TRIAL_SLOTS } from "@/lib/trial-schedule";

export async function GET() {
  return NextResponse.json({
    success: true,
    source: "schedule",
    location: "Jurong Lake Gardens",
    slots: ALL_TRIAL_SLOTS,
  });
}
