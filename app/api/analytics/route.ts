import { NextResponse } from "next/server";
import { readStore } from "@/lib/dataStore";
import { buildAnalyticsSnapshot } from "@/lib/analytics";

export async function GET() {
  const { incidents, inspections, trainings, actions } = await readStore();
  const snapshot = buildAnalyticsSnapshot(incidents, inspections, trainings, actions);
  return NextResponse.json(snapshot);
}
