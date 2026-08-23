import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { sendVerificationEmail } from "@/lib/email";
import crypto from "crypto";

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    if (!email) {
      return NextResponse.json(
        { success: false, error: "Email is required" },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase().trim() },
    });

    if (!user) {
      // Don't reveal if user exists or not
      return NextResponse.json(
        { success: true, message: "If an account exists with that email, a verification link has been sent." }
      );
    }

    if (user.emailVerified) {
      return NextResponse.json(
        { success: true, message: "This email is already verified. You can log in." }
      );
    }

    // Generate new verification token
    const verificationToken = crypto.randomBytes(32).toString("hex");

    await prisma.user.update({
      where: { id: user.id },
      data: { verificationToken },
    });

    // Send verification email
    const requestUrl = request.url;
    await sendVerificationEmail(user.email, user.name, verificationToken, requestUrl);

    return NextResponse.json(
      { success: true, message: "Verification email sent. Check your inbox." }
    );
  } catch (error) {
    console.error("[ResendVerification]", error);
    return NextResponse.json(
      { success: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
