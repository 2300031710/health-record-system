import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const COOKIE_NAME = "hrs_session";

const publicPaths = ["/", "/login", "/register", "/forgot-password", "/reset-password"];
const authPaths = ["/login", "/register", "/forgot-password"];

function getSecret() {
  return new TextEncoder().encode(
    process.env.JWT_SECRET || "health-records-dev-secret-change-in-production"
  );
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.includes(".")
  ) {
    return NextResponse.next();
  }

  const isPublic = publicPaths.includes(pathname);
  const token = request.cookies.get(COOKIE_NAME)?.value;
  let session: { role: string } | null = null;

  if (token) {
    try {
      const { payload } = await jwtVerify(token, getSecret());
      session = { role: payload.role as string };
    } catch {
      session = null;
    }
  }

  if (authPaths.includes(pathname) && session) {
    const dest =
      session.role === "PATIENT"
        ? "/patient/dashboard"
        : session.role === "DOCTOR"
          ? "/doctor/dashboard"
          : "/admin/dashboard";
    return NextResponse.redirect(new URL(dest, request.url));
  }

  if (!isPublic && !session) {
    const login = new URL("/login", request.url);
    login.searchParams.set("redirect", pathname);
    return NextResponse.redirect(login);
  }

  if (pathname.startsWith("/patient") && session?.role !== "PATIENT") {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  if (pathname.startsWith("/doctor") && session?.role !== "DOCTOR") {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  if (pathname.startsWith("/admin") && session?.role !== "ADMIN") {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
