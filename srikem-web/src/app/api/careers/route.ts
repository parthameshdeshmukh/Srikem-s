import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const DEFAULT_RECIPIENT = "prathamesh9891@gmail.com";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const fullName = String(formData.get("fullName") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const position = String(formData.get("position") ?? "").trim();
    const experience = String(formData.get("experience") ?? "").trim();
    const consent = String(formData.get("consent") ?? "") === "true";
    const resume = formData.get("resume");

    if (!fullName || !email || !phone || !position || !experience) {
      return NextResponse.json(
        { error: "Please complete all required application fields." },
        { status: 400 }
      );
    }

    if (!consent) {
      return NextResponse.json(
        { error: "Consent to process application data is required." },
        { status: 400 }
      );
    }

    if (!(resume instanceof File) || resume.size === 0) {
      return NextResponse.json(
        { error: "Please attach your resume in PDF format." },
        { status: 400 }
      );
    }

    const isPdf =
      resume.type === "application/pdf" ||
      resume.name.toLowerCase().endsWith(".pdf");
    if (!isPdf) {
      return NextResponse.json(
        { error: "Only PDF files (.pdf) are accepted for resumes." },
        { status: 400 }
      );
    }

    if (resume.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        { error: "Resume file size must be 5 MB or smaller." },
        { status: 400 }
      );
    }

    const smtpHost = (process.env.SMTP_HOST || "smtp.gmail.com").trim();
    const smtpPort = Number((process.env.SMTP_PORT || "465").trim());
    const smtpUser = (process.env.SMTP_USER ?? "").trim();
    const smtpPassRaw = process.env.SMTP_PASS ?? "";
    const smtpPass = smtpHost.includes("gmail.com")
      ? smtpPassRaw.replace(/\s+/g, "")
      : smtpPassRaw.trim();
    const recipient = (
      process.env.CAREERS_RECIPIENT_EMAIL || DEFAULT_RECIPIENT
    ).trim();

    if (!smtpUser || !smtpPass) {
      const missing = [
        !smtpUser ? "SMTP_USER" : null,
        !smtpPass ? "SMTP_PASS" : null,
      ]
        .filter(Boolean)
        .join(", ");
      const envContext = process.env.VERCEL_ENV || "local";
      return NextResponse.json(
        {
          error: `Email service is not configured (${envContext}): missing ${missing}. Set them in Vercel Environment Variables and redeploy (or in .env.local and restart the dev server).`,
        },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const pdfBuffer = Buffer.from(await resume.arrayBuffer());
    const safeFilename = resume.name.replace(/[^\w.\-() ]+/g, "_");

    await transporter.sendMail({
      from: `"Srikem Careers" <${smtpUser}>`,
      to: recipient,
      replyTo: email,
      subject: `[Career Application] ${position} — ${fullName}`,
      text: [
        "New Career Application Received",
        "================================",
        `Full Name: ${fullName}`,
        `Email Address: ${email}`,
        `Phone Number: ${phone}`,
        `Position Applying For: ${position}`,
        `Years of Experience: ${experience}`,
        `Data Processing Consent: Confirmed`,
        `Attached Resume: ${safeFilename}`,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; color: #0f172a; max-width: 600px;">
          <h2 style="color: #045fa9; margin-bottom: 16px;">New Career Application</h2>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr><td style="padding: 8px 0; font-weight: bold; width: 180px;">Full Name:</td><td>${escapeHtml(fullName)}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">Email Address:</td><td><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">Phone Number:</td><td>${escapeHtml(phone)}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">Position Applying For:</td><td>${escapeHtml(position)}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">Years of Experience:</td><td>${escapeHtml(experience)}</td></tr>
            <tr><td style="padding: 8px 0; font-weight: bold;">Data Consent:</td><td>Confirmed</td></tr>
          </table>
          <p style="margin-top: 18px; font-size: 13px; color: #475569;">
            The candidate's PDF resume (<strong>${escapeHtml(safeFilename)}</strong>) is attached to this email.
          </p>
        </div>
      `,
      attachments: [
        {
          filename: safeFilename,
          content: pdfBuffer,
          contentType: "application/pdf",
        },
      ],
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Career application submission failed:", err);
    return NextResponse.json(
      { error: "Unable to send application right now. Please try again later." },
      { status: 500 }
    );
  }
}
