import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  if (session.role === "PATIENT") {
    const appointments = await prisma.appointment.findMany({
      where: { patientId: session.id },
      include: { doctor: { select: { id: true, name: true, specialty: true } } },
      orderBy: { dateTime: "desc" },
    });
    return NextResponse.json(appointments);
  }

  if (session.role === "DOCTOR") {
    const appointments = await prisma.appointment.findMany({
      where: { doctorId: session.id },
      include: { patient: { select: { id: true, name: true, email: true } } },
      orderBy: { dateTime: "asc" },
    });
    return NextResponse.json(appointments);
  }

  return NextResponse.json({ error: "Forbidden" }, { status: 403 });
}

export async function POST(request: Request) {
  const session = await getSession();
  if (!session || session.role !== "PATIENT") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { doctorId, dateTime, reason } = await request.json();
  if (!doctorId || !dateTime) {
    return NextResponse.json({ error: "Doctor and date/time required" }, { status: 400 });
  }

  const doctor = await prisma.user.findFirst({
    where: { id: doctorId, role: "DOCTOR" },
  });
  if (!doctor) {
    return NextResponse.json({ error: "Doctor not found" }, { status: 404 });
  }

  const appointment = await prisma.appointment.create({
    data: {
      patientId: session.id,
      doctorId,
      dateTime: new Date(dateTime),
      reason: reason || null,
    },
    include: { doctor: { select: { name: true } } },
  });

  await prisma.notification.create({
    data: {
      userId: session.id,
      type: "APPOINTMENT",
      title: "Appointment Booked",
      message: `Your appointment with Dr. ${doctor.name} is scheduled for ${new Date(dateTime).toLocaleString()}`,
    },
  });

  await prisma.notification.create({
    data: {
      userId: doctorId,
      type: "APPOINTMENT",
      title: "New Appointment",
      message: `${session.name} booked an appointment for ${new Date(dateTime).toLocaleString()}`,
    },
  });

  return NextResponse.json(appointment);
}
