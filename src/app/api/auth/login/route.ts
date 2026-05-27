import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { createSession, dashboardPath, verifyPassword } from "@/lib/auth";
import type { Role } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const { email, password, role } = await request.json();

    if (!email || !password || !role) {
      return NextResponse.json({ error: "Email, password, and role are required" }, { status: 400 });
    }

    const user = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
    if (!user) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    if (user.role !== role) {
      return NextResponse.json(
        { error: `This account is registered as ${user.role.toLowerCase()}, not ${role.toLowerCase()}` },
        { status: 401 }
      );
    }

    const valid = await verifyPassword(password, user.passwordHash);
    if (!valid) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    await createSession({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role as Role,
    });

    return NextResponse.json({ redirect: dashboardPath(user.role) });
  } catch {
    return NextResponse.json({ error: "Login failed" }, { status: 500 });
  }
}
