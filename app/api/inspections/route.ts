import { NextResponse } from "next/server";
import { addInspection, listInspections } from "@/lib/dataStore";
import { validateInspectionPayload } from "@/lib/validators";

export async function GET() {
  const inspections = await listInspections();
  return NextResponse.json(inspections);
}

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const error = validateInspectionPayload(payload);
    if (error) {
      return NextResponse.json({ error }, { status: 400 });
    }
    const inspection = await addInspection({
      site: payload.site,
      inspector: payload.inspector,
      scheduledFor: payload.scheduledFor,
      completedOn: payload.completedOn,
      status: payload.status,
      focusArea: payload.focusArea,
      findings: payload.findings ?? [],
      score: payload.score ?? 0
    });
    return NextResponse.json(inspection, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
