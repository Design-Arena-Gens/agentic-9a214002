import { NextResponse } from "next/server";
import { addIncident, listIncidents } from "@/lib/dataStore";
import { validateIncidentPayload } from "@/lib/validators";

export async function GET() {
  const incidents = await listIncidents();
  return NextResponse.json(incidents);
}

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const error = validateIncidentPayload(payload);
    if (error) {
      return NextResponse.json({ error }, { status: 400 });
    }
    const incident = await addIncident({
      title: payload.title,
      reportedBy: payload.reportedBy,
      location: payload.location,
      reportedOn: payload.reportedOn,
      severity: payload.severity,
      status: payload.status,
      description: payload.description,
      rootCause: payload.rootCause,
      correctiveActions: payload.correctiveActions ?? []
    });
    return NextResponse.json(incident, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
