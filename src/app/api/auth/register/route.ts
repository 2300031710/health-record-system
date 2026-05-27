import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createSession, dashboardPath, hashPassword } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, password, role, phone, specialty } = body;

    if (!name || !email || !password || !role) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    if (!["PATIENT", "DOCTOR"].includes(role)) {
      return NextResponse.json({ error: "Invalid role for registration" }, { status: 400 });
    }

    if (role === "DOCTOR" && !specialty) {
      return NextResponse.json({ error: "Specialty is required for doctors" }, { status: 400 });
    }

    const existing = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });
    if (existing) {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 });
    }

    const user = await prisma.user.create({
      data: {
        name,
        email: email.toLowerCase(),
        passwordHash: await hashPassword(password),
        role,
        phone: phone || null,
        specialty: role === "DOCTOR" ? specialty : null,
      },
    });

    await createSession({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });

    return NextResponse.json({ redirect: dashboardPath(user.role) });
  } catch {
    return NextResponse.json({ error: "Registration failed" }, { status: 500 });
  }
}
