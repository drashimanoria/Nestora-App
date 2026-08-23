import nodemailer from "nodemailer";

// Brevo SMTP — free tier: 300 emails/day, sends to ANY address
const transporter = process.env.BREVO_SMTP_KEY
  ? nodemailer.createTransport({
      host: "smtp-relay.brevo.com",
      port: 587,
      auth: {
        user: process.env.BREVO_SMTP_LOGIN || process.env.BREVO_USER,
        pass: process.env.BREVO_SMTP_KEY,
      },
    })
  : null;

const FROM_EMAIL = process.env.EMAIL_FROM || "Nestora <onboarding@resend.dev>";

export function getAppUrl(requestUrl?: string): string {
  if (process.env.NEXT_PUBLIC_APP_URL && process.env.NEXT_PUBLIC_APP_URL !== "http://localhost:3000") {
    return process.env.NEXT_PUBLIC_APP_URL;
  }
  if (requestUrl) {
    try {
      const url = new URL(requestUrl);
      return url.origin;
    } catch {}
  }
  return process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
}

export function isEmailConfigured(): boolean {
  return transporter !== null;
}

async function send(to: string, subject: string, html: string): Promise<boolean> {
  if (!transporter) {
    console.log("[Email] Brevo SMTP not configured. Set BREVO_SMTP_KEY in .env");
    console.log("[Email] Would send to:", to, "| Subject:", subject);
    return false;
  }

  try {
    const info = await transporter.sendMail({
      from: FROM_EMAIL,
      to,
      subject,
      html,
    });
    console.log(`[Email] Sent to ${to} | Subject: ${subject} | ID: ${info.messageId}`);
    return true;
  } catch (error) {
    console.error(`[Email] Failed to send to ${to}:`, error);
    return false;
  }
}

// Shared email footer with link back to Nestora
function emailFooter(appUrl: string): string {
  return `
    <div style="text-align: center; margin: 24px 0 0 0;">
      <a href="${appUrl}" style="display: inline-block; padding: 10px 24px; background: linear-gradient(135deg, #6c5ce7, #00b4d8); color: white; text-decoration: none; border-radius: 8px; font-size: 13px; font-weight: 600;">Open Nestora</a>
    </div>
    <hr style="border: none; border-top: 1px solid #1e293b; margin: 28px 0 16px 0;" />
    <p style="margin: 0; color: #475569; font-size: 12px; text-align: center;">
      <a href="${appUrl}" style="color: #a29bfe; text-decoration: none;">Nestora — Society Maintenance Platform</a>
    </p>
  `;
}

// 1. Verification email — already has verify button, add footer link
export async function sendVerificationEmail(
  toEmail: string,
  userName: string,
  token: string,
  requestUrl?: string
): Promise<boolean> {
  const appUrl = getAppUrl(requestUrl);
  const verifyUrl = `${appUrl}/api/auth/verify?token=${token}`;

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 32px; background: #0a0a12; color: #e2e8f0;">
      <div style="text-align: center; margin-bottom: 24px;">
        <div style="display: inline-block; width: 48px; height: 48px; border-radius: 12px; background: linear-gradient(135deg, #6c5ce7, #00b4d8); text-align: center; line-height: 48px; font-size: 20px; font-weight: bold; color: white;">N</div>
      </div>
      <h2 style="margin: 0 0 16px 0; color: #ffffff; text-align: center;">Welcome to Nestora!</h2>
      <p style="margin: 0 0 16px 0;">Hi ${userName},</p>
      <p style="margin: 0 0 24px 0; color: #94a3b8;">Thanks for registering on Nestora. Please verify your email to activate your account and start reporting issues.</p>
      <div style="text-align: center; margin: 32px 0;">
        <a href="${verifyUrl}" style="display: inline-block; padding: 14px 32px; background: linear-gradient(135deg, #6c5ce7, #00b4d8); color: white; text-decoration: none; border-radius: 10px; font-size: 15px; font-weight: 600;">Verify My Email</a>
      </div>
      <p style="margin: 24px 0 0 0; color: #64748b; font-size: 13px; text-align: center;">If the button doesn't work, copy this link:<br/><a href="${verifyUrl}" style="color: #a29bfe;">${verifyUrl}</a></p>
      ${emailFooter(appUrl)}
    </div>
  `;

  return send(toEmail, "Verify your email - Nestora", html);
}

// 2. Status update email — links to complaint detail page
export async function sendStatusUpdateEmail(
  toEmail: string,
  residentName: string,
  complaintTitle: string,
  complaintNumber: string,
  newStatus: string,
  adminNote?: string | null,
  complaintId?: string
): Promise<boolean> {
  const statusColor = newStatus === "RESOLVED" ? "#10b981" : newStatus === "IN_PROGRESS" ? "#f59e0b" : "#6c5ce7";
  const appUrl = getAppUrl();
  const complaintUrl = complaintId ? `${appUrl}/complaints/${complaintId}` : `${appUrl}/complaints`;

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 32px; background: #0a0a12; color: #e2e8f0;">
      <div style="text-align: center; margin-bottom: 24px;">
        <div style="display: inline-block; width: 48px; height: 48px; border-radius: 12px; background: linear-gradient(135deg, #6c5ce7, #00b4d8); text-align: center; line-height: 48px; font-size: 20px; font-weight: bold; color: white;">N</div>
      </div>
      <h2 style="margin: 0 0 16px 0; color: #ffffff; text-align: center;">Complaint Updated</h2>
      <p style="margin: 0 0 16px 0;">Hi ${residentName},</p>
      <p style="margin: 0 0 16px 0; color: #94a3b8;">Your complaint <strong style="color: #a29bfe;">${complaintNumber}</strong> has been updated.</p>
      <div style="background: #12121e; border-left: 4px solid ${statusColor}; padding: 16px; margin: 20px 0; border-radius: 0 10px 10px 0;">
        <p style="margin: 0 0 8px 0;"><strong style="color: #ffffff;">Issue:</strong> ${complaintTitle}</p>
        <p style="margin: 0;"><strong style="color: #ffffff;">Status:</strong> <span style="color: ${statusColor}; font-weight: 600;">${newStatus.replace("_", " ")}</span></p>
        ${adminNote ? `<p style="margin: 12px 0 0 0; color: #94a3b8; font-size: 13px;"><strong>Note:</strong> ${adminNote}</p>` : ""}
      </div>
      <div style="text-align: center; margin: 28px 0;">
        <a href="${complaintUrl}" style="display: inline-block; padding: 12px 28px; background: linear-gradient(135deg, #6c5ce7, #00b4d8); color: white; text-decoration: none; border-radius: 10px; font-size: 14px; font-weight: 600;">View Complaint</a>
      </div>
      ${emailFooter(appUrl)}
    </div>
  `;

  return send(toEmail, `${complaintNumber} — ${complaintTitle} (${newStatus.replace("_", " ")})`, html);
}

// 3. Notice email — links to notices page
export async function sendImportantNoticeEmail(
  toEmail: string,
  residentName: string,
  noticeTitle: string,
  noticeContent: string
): Promise<boolean> {
  const truncated = noticeContent.length > 200 ? noticeContent.slice(0, 200) + "..." : noticeContent;
  const appUrl = getAppUrl();

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 32px; background: #0a0a12; color: #e2e8f0;">
      <div style="text-align: center; margin-bottom: 24px;">
        <div style="display: inline-block; width: 48px; height: 48px; border-radius: 12px; background: linear-gradient(135deg, #6c5ce7, #00b4d8); text-align: center; line-height: 48px; font-size: 20px; font-weight: bold; color: white;">N</div>
      </div>
      <h2 style="margin: 0 0 16px 0; color: #ffffff; text-align: center;">📢 Notice from Admin</h2>
      <p style="margin: 0 0 16px 0;">Hi ${residentName},</p>
      <p style="margin: 0 0 16px 0; color: #94a3b8;">A notice has been posted on the society notice board.</p>
      <div style="background: #12121e; border-left: 4px solid #d4748a; padding: 16px; margin: 20px 0; border-radius: 0 10px 10px 0;">
        <p style="margin: 0 0 8px 0; font-weight: 600; color: #ffffff;">${noticeTitle}</p>
        <p style="margin: 0; color: #94a3b8; font-size: 14px;">${truncated}</p>
      </div>
      <div style="text-align: center; margin: 28px 0;">
        <a href="${appUrl}/notices" style="display: inline-block; padding: 12px 28px; background: linear-gradient(135deg, #6c5ce7, #00b4d8); color: white; text-decoration: none; border-radius: 10px; font-size: 14px; font-weight: 600;">View Notice Board</a>
      </div>
      ${emailFooter(appUrl)}
    </div>
  `;

  return send(toEmail, `📢 ${noticeTitle} — Nestora`, html);
}

// 4. Complaint confirmation email — already has View My Complaints button
export async function sendComplaintConfirmationEmail(
  toEmail: string,
  userName: string,
  complaintNumber: string,
  complaintTitle: string,
  category: string,
  priority: string,
  appUrl?: string
): Promise<boolean> {
  const categoryLabels: Record<string, string> = {
    PLUMBING: "🔧 Plumbing",
    ELECTRICAL: "⚡ Electrical",
    WATER_SUPPLY: "💧 Water Supply",
    ELEVATOR: "🛗 Elevator",
    CLEANING: "🧹 Cleaning",
    SECURITY: "🛡️ Security",
    PARKING: "🅿️ Parking",
    PEST_CONTROL: "🐛 Pest & Insects",
    NEIGHBOUR: "👥 Neighbour Disturbance",
    COMMON_AREA: "🏢 Common Area",
    STRUCTURAL: "🧱 Structural",
    FIRE_SAFETY: "🔥 Fire Safety",
    OTHER: "📋 Other",
  };

  const priorityColors: Record<string, string> = {
    LOW: "#94a3b8",
    MEDIUM: "#f59e0b",
    HIGH: "#ef4444",
    URGENT: "#dc2626",
  };

  const categoryLabel = categoryLabels[category] || category;
  const priorityColor = priorityColors[priority] || "#6c5ce7";
  const baseUrl = appUrl || getAppUrl();

  const html = `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 32px; background: #0a0a12; color: #e2e8f0;">
      <div style="text-align: center; margin-bottom: 24px;">
        <div style="display: inline-block; width: 48px; height: 48px; border-radius: 12px; background: linear-gradient(135deg, #6c5ce7, #00b4d8); text-align: center; line-height: 48px; font-size: 20px; font-weight: bold; color: white;">N</div>
      </div>
      <h2 style="margin: 0 0 16px 0; color: #ffffff; text-align: center;">✅ Complaint Received</h2>
      <p style="margin: 0 0 16px 0;">Hi ${userName},</p>
      <p style="margin: 0 0 16px 0; color: #94a3b8;">Your maintenance complaint has been successfully submitted and is now <strong style="color: #10b981;">Open</strong>. Our admin team will review it shortly.</p>
      <div style="background: #12121e; border-left: 4px solid #6c5ce7; padding: 16px; margin: 20px 0; border-radius: 0 10px 10px 0;">
        <p style="margin: 0 0 12px 0;"><strong style="color: #ffffff;">Complaint #:</strong> <span style="color: #a29bfe;">${complaintNumber}</span></p>
        <p style="margin: 0 0 8px 0;"><strong style="color: #ffffff;">Issue:</strong> ${complaintTitle}</p>
        <p style="margin: 0 0 8px 0;"><strong style="color: #ffffff;">Category:</strong> ${categoryLabel}</p>
        <p style="margin: 0;"><strong style="color: #ffffff;">Priority:</strong> <span style="color: ${priorityColor}; font-weight: 600;">${priority}</span></p>
      </div>
      <div style="background: #0d0d18; border-radius: 10px; padding: 16px; margin: 20px 0; border: 1px solid #1e293b;">
        <p style="margin: 0 0 8px 0; color: #94a3b8; font-size: 14px;">📌 <strong>What happens next?</strong></p>
        <p style="margin: 0 0 6px 0; color: #64748b; font-size: 13px;">1. Admin reviews your complaint</p>
        <p style="margin: 0 0 6px 0; color: #64748b; font-size: 13px;">2. Status changes to <span style="color: #f59e0b;">In Progress</span> when assigned</p>
        <p style="margin: 0; color: #64748b; font-size: 13px;">3. You'll get an email when it's <span style="color: #10b981;">Resolved</span></p>
      </div>
      <div style="text-align: center; margin: 28px 0;">
        <a href="${baseUrl}/complaints" style="display: inline-block; padding: 12px 28px; background: linear-gradient(135deg, #6c5ce7, #00b4d8); color: white; text-decoration: none; border-radius: 10px; font-size: 14px; font-weight: 600;">View My Complaints</a>
      </div>
      ${emailFooter(baseUrl)}
    </div>
  `;

  return send(toEmail, `${complaintNumber} — Complaint Received ✅`, html);
}
