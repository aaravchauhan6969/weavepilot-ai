import { NextResponse } from "next/server";
import { OAuth2Client } from "google-auth-library";
import jwt from "jsonwebtoken";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

const googleClient = new OAuth2Client(
  process.env.GOOGLE_CLIENT_ID
);

export async function POST(request: Request) {
  try {
    const { credential, action } = await request.json();

    if (!credential) {
      return NextResponse.json(
        {
          success: false,
          error: "Google authentication token is required.",
        },
        { status: 400 }
      );
    }

    if (action !== "login" && action !== "signup") {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid authentication action.",
        },
        { status: 400 }
      );
    }

    const googleClientId = process.env.GOOGLE_CLIENT_ID;

    if (!googleClientId) {
      throw new Error("GOOGLE_CLIENT_ID is missing.");
    }

    // Verify Google ID token
    const ticket = await googleClient.verifyIdToken({
      idToken: credential,
      audience: googleClientId,
    });

    const payload = ticket.getPayload();

    if (!payload) {
      return NextResponse.json(
        {
          success: false,
          error: "Unable to verify Google account.",
        },
        { status: 401 }
      );
    }

    const googleId = payload.sub;
    const email = payload.email?.toLowerCase();
    const name = payload.name || "WeavePilot User";

    if (!googleId || !email) {
      return NextResponse.json(
        {
          success: false,
          error: "Google account information is incomplete.",
        },
        { status: 400 }
      );
    }

    await connectDB();

    // Find user by Google ID first
    let user = await User.findOne({ googleId });

    // =========================================================
    // GOOGLE SIGN UP
    // =========================================================
    if (action === "signup") {
      // Google account is already registered
      if (user) {
        return NextResponse.json(
          {
            success: false,
            error:
              "This Google account is already registered. Please log in instead.",
          },
          { status: 409 }
        );
      }

      // Check whether this email already belongs to another account
      const existingEmailUser = await User.findOne({ email });

      if (existingEmailUser) {
        return NextResponse.json(
          {
            success: false,
            error:
              "An account with this email already exists. Please log in using your existing account.",
          },
          { status: 409 }
        );
      }

      // Create new Google user
      user = await User.create({
        name,
        email,
        googleId,
        authProvider: "google",
      });
    }

    // =========================================================
    // GOOGLE LOGIN
    // =========================================================
    if (action === "login") {
      if (!user) {
        return NextResponse.json(
          {
            success: false,
            error:
              "No WeavePilot account found for this Google account. Please sign up first.",
          },
          { status: 404 }
        );
      }
    }

    // =========================================================
    // CREATE JWT SESSION
    // =========================================================

    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      throw new Error("JWT_SECRET is missing.");
    }

    const token = jwt.sign(
      {
        userId: user._id.toString(),
        email: user.email,
        name: user.name,
      },
      jwtSecret,
      {
        expiresIn: "7d",
      }
    );

    const response = NextResponse.json({
      success: true,
      message:
        action === "signup"
          ? "Google account created successfully."
          : "Google login successful.",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });

    response.cookies.set("weavepilot_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Google authentication error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Google authentication failed.",
      },
      { status: 500 }
    );
  }
}