import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { hashPassword } from "@/lib/auth";
import { validateEmail, validatePassword } from "@/lib/utils";
import { sendVerificationEmail } from "@/lib/email";
import crypto from "crypto";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, password, flatNumber, phone } = body;

    if (!name || !email || !password || !flatNumber) {
      return NextResponse.json(
        { success: false, error: "Name, email, password, and flat number are required" },
        { status: 400 }
      );
    }

    if (!validateEmail(email)) {
      return NextResponse.json(
        { success: false, error: "Invalid email address" },
        { status: 400 }
      );
    }

    const passwordError = validatePassword(password);
    if (passwordError) {
      return NextResponse.json(
        { success: false, error: passwordError },
        { status: 400 }
      );
    }

    const existing = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
    if (existing) {
      return NextResponse.json(
        { success: false, error: "An account with this email already exists" },
        { status: 409 }
      );
    }

    const passwordHash = await hashPassword(password);
    const verificationToken = crypto.randomBytes(32).toString("hex");

    const user = await prisma.user.create({
      data: {
        name: name.trim(),
        email: email.toLowerCase().trim(),
        passwordHash,
        role: "RESIDENT",
        flatNumber: flatNumber.trim(),
        phone: phone?.trim() || null,
        emailVerified: false,
        verificationToken,
      },
    });

    // Send verification email NOW — await it so we know if it worked
    const requestUrl = request.url;
    let emailSent = false;
    try {
      emailSent = await sendVerificationEmail(user.email, user.name, verificationToken, requestUrl);
    } catch (e) {
      console.error("[Register] Email send failed:", e);
    }

    const message = emailSent
      ? "Account created. Please check your email for a verification link."
      : "Account created, but we couldn't send the verification email. Please use 'Resend verification' on the login page.";

    return NextResponse.json(
      {
        success: true,
        data: { id: user.id, name: user.name, email: user.email },
        message,
        emailSent,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[Register]", error);
    return NextResponse.json(
      { success: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
