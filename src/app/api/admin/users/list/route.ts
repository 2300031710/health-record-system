import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import type { Role } from "@/lib/types";

export async function GET(request: Request) {
  const session = await getSession();
  if (!session || session.role !== "ADMIN") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const role = searchParams.get("role") as Role;

  const users = await prisma.user.findMany({
    where: { role },
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      specialty: true,
    },
    orderBy: { name: "asc" },
  });

  return NextResponse.json(users);
}
