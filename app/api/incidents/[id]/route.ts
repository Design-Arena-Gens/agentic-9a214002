import { NextResponse } from "next/server";
import { deleteIncident, updateIncident } from "@/lib/dataStore";
import { validateIncidentPayload } from "@/lib/validators";

interface RouteContext {
  params: { id: string };
}

export async function PUT(request: Request, context: RouteContext) {
  try {
    const payload = await request.json();
    const error = validateIncidentPayload(payload);
    if (error) {
      return NextResponse.json({ error }, { status: 400 });
    }
    const updated = await updateIncident(context.params.id, payload);
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: "Unable to update incident" }, { status: 400 });
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    await deleteIncident(context.params.id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Unable to delete incident" }, { status: 400 });
  }
}
