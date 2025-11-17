import { NextResponse } from "next/server";
import { deleteInspection, updateInspection } from "@/lib/dataStore";
import { validateInspectionPayload } from "@/lib/validators";

interface RouteContext {
  params: { id: string };
}

export async function PUT(request: Request, context: RouteContext) {
  try {
    const payload = await request.json();
    const error = validateInspectionPayload(payload);
    if (error) {
      return NextResponse.json({ error }, { status: 400 });
    }
    const updated = await updateInspection(context.params.id, payload);
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: "Unable to update inspection" }, { status: 400 });
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    await deleteInspection(context.params.id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Unable to delete inspection" }, { status: 400 });
  }
}
