import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const doctors = await prisma.user.findMany({
    where: { role: "DOCTOR" },
    select: { id: true, name: true, specialty: true, email: true },
    orderBy: { name: "asc" },
  });
  return NextResponse.json(doctors);
}
