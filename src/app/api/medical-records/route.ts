import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const session = await getSession();
  if (!session || session.role !== "DOCTOR") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { patientId, diagnosis, treatment, notes, visitDate } = await request.json();
  if (!patientId || !diagnosis || !treatment) {
    return NextResponse.json({ error: "Patient, diagnosis, and treatment required" }, { status: 400 });
  }

  const record = await prisma.medicalRecord.create({
    data: {
      patientId,
      doctorId: session.id,
      diagnosis,
      treatment,
      notes: notes || null,
      visitDate: visitDate ? new Date(visitDate) : new Date(),
    },
  });

  return NextResponse.json(record);
}
