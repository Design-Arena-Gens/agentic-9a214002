import { NextResponse } from "next/server";
import { deleteTraining, updateTraining } from "@/lib/dataStore";
import { validateTrainingPayload } from "@/lib/validators";

interface RouteContext {
  params: { id: string };
}

export async function PUT(request: Request, context: RouteContext) {
  try {
    const payload = await request.json();
    const error = validateTrainingPayload(payload);
    if (error) {
      return NextResponse.json({ error }, { status: 400 });
    }
    const updated = await updateTraining(context.params.id, payload);
    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json({ error: "Unable to update training" }, { status: 400 });
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
  try {
    await deleteTraining(context.params.id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Unable to delete training" }, { status: 400 });
  }
}
