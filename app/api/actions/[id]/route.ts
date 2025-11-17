import { NextResponse } from "next/server";
import { deleteAction, updateAction } from "@/lib/dataStore";
import { validateActionPayload } from "@/lib/validators";

interface RouteContext {
  params: { id: string };
}

export async function PUT(request: Request, context: RouteContext) {
  try {
    const payload = await request.json();
    const error = validateActionPayload(payload);
    if (error) {
      return NextResponse.json({ error }, { status: 400 });
    }
    const updated = await updateAction(context.params.id, payload);
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: "Unable to update action" }, { status: 400 });
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    await deleteAction(context.params.id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Unable to delete action" }, { status: 400 });
  }
}
