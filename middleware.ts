import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function middleware(request: NextRequest) {
  const token = request.cookies.get("weavepilot_token")?.value;

  // No token → login
  if (!token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const jwtSecret = process.env.JWT_SECRET;

  if (!jwtSecret) {
    console.error("JWT_SECRET is missing.");
    return NextResponse.redirect(new URL("/login", request.url));
  }

  try {
    const secret = new TextEncoder().encode(jwtSecret);

    await jwtVerify(token, secret);

    // Token valid → allow dashboard
    return NextResponse.next();
  } catch (error) {
    console.error("Invalid or expired JWT:", error);

    const response = NextResponse.redirect(
      new URL("/login", request.url)
    );

    response.cookies.delete("weavepilot_token");

    return response;
  }
}

export const config = {
  matcher: ["/dashboard/:path*"],
};