import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const session = await getSession();
  if (!session || session.role !== "DOCTOR") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { patientId, medicine, dosage, frequency, duration, instructions } = body;
  if (!patientId || !medicine || !dosage || !frequency || !duration) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  const rx = await prisma.prescription.create({
    data: {
      patientId,
      doctorId: session.id,
      medicine,
      dosage,
      frequency,
      duration,
      instructions: instructions || null,
    },
  });

  await prisma.notification.create({
    data: {
      userId: patientId,
      type: "PRESCRIPTION",
      title: "New Prescription",
      message: `Dr. ${session.name} prescribed ${medicine} (${dosage}) - ${frequency}`,
    },
  });

  return NextResponse.json(rx);
}

export async function PATCH(request: Request) {
  const session = await getSession();
  if (!session || session.role !== "DOCTOR") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id, medicine, dosage, frequency, duration, instructions, active } = await request.json();
  if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 });

  const existing = await prisma.prescription.findFirst({
    where: { id, doctorId: session.id },
  });
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const updated = await prisma.prescription.update({
    where: { id },
    data: {
      ...(medicine && { medicine }),
      ...(dosage && { dosage }),
      ...(frequency && { frequency }),
      ...(duration && { duration }),
      ...(instructions !== undefined && { instructions }),
      ...(active !== undefined && { active }),
    },
  });

  return NextResponse.json(updated);
}
