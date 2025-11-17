import { NextResponse } from "next/server";
import { addTraining, listTrainings } from "@/lib/dataStore";
import { validateTrainingPayload } from "@/lib/validators";

export async function GET() {
  const trainings = await listTrainings();
  return NextResponse.json(trainings);
}

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const error = validateTrainingPayload(payload);
    if (error) {
      return NextResponse.json({ error }, { status: 400 });
    }
    const training = await addTraining({
      topic: payload.topic,
      facilitator: payload.facilitator,
      scheduledFor: payload.scheduledFor,
      location: payload.location,
      status: payload.status,
      attendees: payload.attendees ?? [],
      certification: payload.certification
    });
    return NextResponse.json(training, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
