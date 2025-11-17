import { NextResponse } from "next/server";
import { addAction, listActions } from "@/lib/dataStore";
import { validateActionPayload } from "@/lib/validators";

export async function GET() {
  const actions = await listActions();
  return NextResponse.json(actions);
}

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const error = validateActionPayload(payload);
    if (error) {
      return NextResponse.json({ error }, { status: 400 });
    }
    const action = await addAction({
      title: payload.title,
      owner: payload.owner,
      dueDate: payload.dueDate,
      status: payload.status,
      relatedRecord: payload.relatedRecord,
      notes: payload.notes
    });
    return NextResponse.json(action, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
