import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import path from "path";
import { generateOTP, saveOTP, type OTPRole } from "@/lib/otp-store";

const smtpPort = Number(process.env.SMTP_PORT) || 465;

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: smtpPort,
  secure: smtpPort === 465,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  connectionTimeout: 10000,
  greetingTimeout: 10000,
  socketTimeout: 15000,
});

const BUCEES_LOGO_CID = "bucees-logo@compass";

function getLogoAttachment() {
  const logoPath = path.join(process.cwd(), "public/logos/bucees-logo.png");
  return {
    filename: "bucees-logo.png",
    path: logoPath,
    cid: BUCEES_LOGO_CID,
  };
}

function buildOtpEmail(otp: string, role: OTPRole) {
  const roleLabel = role === "manager" ? "Travel Center Manager" : "Corporate Operations";

  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Verification code</title>
</head>
<body style="margin:0;padding:0;background:#F4F4F4;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F4F4F4;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:480px;background:#FFFFFF;border-radius:16px;overflow:hidden;border:1px solid #EAEAEA;box-shadow:0 8px 30px rgba(212,20,38,0.06);">
          <!-- Red header bar -->
          <tr>
            <td style="background:#D41426;padding:20px 28px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="vertical-align:middle;">
                    <table role="presentation" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="width:40px;height:40px;vertical-align:middle;">
                          <img src="cid:${BUCEES_LOGO_CID}" alt="Buc-ee's" width="40" height="40" style="display:block;border-radius:50%;border:0;" />
                        </td>
                        <td style="padding-left:12px;">
                          <div style="font-size:16px;font-weight:700;color:#FFFFFF;line-height:1.2;">
                            Buc-ee's <span style="color:#FFE08A;">Beaver AI</span>
                          </div>
                          <div style="font-size:11px;color:rgba(255,255,255,0.8);margin-top:3px;letter-spacing:0.04em;">
                            Powered by Cisco
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding:32px 28px 28px;">
              <p style="margin:0 0 6px;font-size:13px;font-weight:600;color:#D41426;text-transform:uppercase;letter-spacing:0.12em;">
                Secure sign-in
              </p>
              <h1 style="margin:0 0 8px;font-size:22px;font-weight:700;color:#111111;line-height:1.3;">
                Your verification code
              </h1>
              <p style="margin:0 0 24px;font-size:14px;color:#5C5C5C;line-height:1.5;">
                Use this code to access the <strong style="color:#111111;">${roleLabel}</strong> portal. It expires in 5 minutes.
              </p>

              <!-- OTP code (single copyable string) -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 24px;">
                <tr>
                  <td align="center" style="padding:18px 24px;background:#FFFFFF;border:2px solid #E8E8E8;border-radius:12px;">
                    <span style="font-family:'SF Mono',Menlo,Consolas,monospace;font-size:32px;font-weight:700;color:#D41426;letter-spacing:0.08em;-webkit-user-select:all;user-select:all;">${otp}</span>
                  </td>
                </tr>
              </table>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FFF5F5;border:1px solid #F5D0D4;border-radius:12px;">
                <tr>
                  <td style="padding:14px 16px;">
                    <p style="margin:0;font-size:12px;color:#8A3A42;line-height:1.5;">
                      <strong style="color:#D41426;">Secured by Cisco AI Defense.</strong>
                      Never share this code. If you didn&apos;t request it, you can safely ignore this email.
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:16px 28px 24px;border-top:1px solid #F0F0F0;">
              <p style="margin:0;font-size:11px;color:#8A8A8A;line-height:1.5;text-align:center;">
                Buc-ee&apos;s Beaver AI · Secured by Cisco AI Defense
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function POST(req: Request) {
  try {
    const { email, role } = await req.json();

    if (!email || !role) {
      return NextResponse.json({ error: "Email and role are required" }, { status: 400 });
    }

    const otpRole: OTPRole = role === "manager" ? "manager" : "corporate";
    const otp = generateOTP();
    saveOTP(email, otp, otpRole);

    const fromAddress =
      process.env.SMTP_FROM?.includes("ShelfSync")
        ? `Buc-ee's Beaver AI <${process.env.SMTP_USER || "noreply@bucees.com"}>`
        : process.env.SMTP_FROM || `Buc-ee's Beaver AI <${process.env.SMTP_USER || "noreply@bucees.com"}>`;

    await transporter.sendMail({
      from: fromAddress,
      to: email,
      subject: `Your Buc-ee's Beaver AI code: ${otp}`,
      text: `Your Buc-ee's Beaver AI verification code is ${otp}. It expires in 5 minutes. Portal: ${otpRole === "manager" ? "Travel Center Manager" : "Corporate Operations"}. Secured by Cisco AI Defense.`,
      html: buildOtpEmail(otp, otpRole),
      attachments: [getLogoAttachment()],
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Send OTP error:", error);
    return NextResponse.json({ error: "Failed to send verification code" }, { status: 500 });
  }
}
