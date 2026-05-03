import { Resend } from "resend";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    console.error("RESEND_API_KEY is not set");
    return NextResponse.json(
      { error: "Server not configured. Please contact us directly at reach@ironflame.in" },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();
    const { name, email, phone, service, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and message are required" },
        { status: 400 }
      );
    }

    const resend = new Resend(apiKey);

    const submittedAt = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "medium",
      timeStyle: "short",
    });

    const getServiceLabel = (value: string) => {
      const labels: Record<string, string> = {
        web: "Web Application",
        mobile: "Mobile Application",
        both: "Web + Mobile",
        other: "Something Else",
      };
      return labels[value] || "Not specified";
    };

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ironflame.in";
    const logoUrl = `${siteUrl}/logo.png`;

    const emailHtml = `
      <div style="margin: 0; padding: 0; background-color: #0a0a0a; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px; margin: 0 auto; background-color: #111111;">
          <!-- Header with logo -->
          <tr>
            <td style="padding: 40px 30px 30px; text-align: center; background: linear-gradient(135deg, #ea580c, #f59e0b);">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="text-align: center;">
                    <img src="${logoUrl}" alt="Ironflame Solutions" style="height: 48px; width: auto; margin-bottom: 16px;" />
                    <h1 style="margin: 0; font-size: 28px; font-weight: 800; color: #ffffff; letter-spacing: -0.5px;">
                      🔥 New Lead
                    </h1>
                    <p style="margin: 8px 0 0; font-size: 14px; color: rgba(255,255,255,0.8);">
                      Ironflame Solutions Contact Form
                    </p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Contact details -->
          <tr>
            <td style="padding: 30px;">
              <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #1a1a1a; border-radius: 12px; border: 1px solid #2a2a2a;">
                <tr>
                  <td style="padding: 24px;">
                    <h2 style="margin: 0 0 20px; font-size: 18px; font-weight: 600; color: #f97316;">Contact Details</h2>
                    
                    <table width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="padding: 12px 0; border-bottom: 1px solid #2a2a2a; color: #888888; font-size: 13px; width: 100px;">
                          Name
                        </td>
                        <td style="padding: 12px 0; border-bottom: 1px solid #2a2a2a; color: #ffffff; font-size: 15px; font-weight: 500;">
                          ${name}
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 12px 0; border-bottom: 1px solid #2a2a2a; color: #888888; font-size: 13px;">
                          Email
                        </td>
                        <td style="padding: 12px 0; border-bottom: 1px solid #2a2a2a;">
                          <a href="mailto:${email}" style="color: #f97316; text-decoration: none; font-size: 15px; font-weight: 500;">${email}</a>
                        </td>
                      </tr>
                      ${phone ? `
                      <tr>
                        <td style="padding: 12px 0; border-bottom: 1px solid #2a2a2a; color: #888888; font-size: 13px;">
                          Phone
                        </td>
                        <td style="padding: 12px 0; border-bottom: 1px solid #2a2a2a;">
                          <a href="tel:${phone}" style="color: #ffffff; text-decoration: none; font-size: 15px; font-weight: 500;">${phone}</a>
                        </td>
                      </tr>` : ""}
                      <tr>
                        <td style="padding: 12px 0; border-bottom: 1px solid #2a2a2a; color: #888888; font-size: 13px;">
                          Service
                        </td>
                        <td style="padding: 12px 0; border-bottom: 1px solid #2a2a2a;">
                          <span style="display: inline-block; background-color: rgba(249,115,22,0.15); color: #f97316; padding: 4px 12px; border-radius: 20px; font-size: 13px; font-weight: 500;">
                            ${getServiceLabel(service || "")}
                          </span>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 12px 0; color: #888888; font-size: 13px;">
                          Submitted
                        </td>
                        <td style="padding: 12px 0; color: #888888; font-size: 13px;">
                          ${submittedAt}
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Message -->
          <tr>
            <td style="padding: 0 30px 30px;">
              <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #1a1a1a; border-radius: 12px; border: 1px solid #2a2a2a;">
                <tr>
                  <td style="padding: 24px;">
                    <h2 style="margin: 0 0 16px; font-size: 18px; font-weight: 600; color: #f97316;">Message</h2>
                    <div style="background-color: #111111; border-radius: 8px; padding: 16px; border-left: 3px solid #f97316;">
                      <p style="margin: 0; color: #d1d5db; font-size: 15px; line-height: 1.6; white-space: pre-wrap;">${message}</p>
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Quick actions -->
          <tr>
            <td style="padding: 0 30px 30px;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding: 12px;">
                    <a href="mailto:${email}?subject=Re: Your project inquiry" style="display: block; text-align: center; background-color: #f97316; color: #ffffff; text-decoration: none; padding: 14px 24px; border-radius: 10px; font-size: 15px; font-weight: 600;">
                      Reply via Email
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding: 20px 30px 30px; border-top: 1px solid #2a2a2a; text-align: center;">
              <p style="margin: 0 0 8px; font-size: 16px; font-weight: 700; color: #ffffff;">
                Ironflame<span style="color: #f97316;">Solutions</span>
              </p>
              <p style="margin: 0; font-size: 12px; color: #666666;">
                Engineering built like iron, ignited by ideas.
              </p>
            </td>
          </tr>
        </table>
      </div>
    `;

    const { data, error } = await resend.emails.send({
      from: "Ironflame Solutions <noreply@ironflame.in>",
      to: ["reach@ironflame.in"],
      replyTo: email,
      subject: `New contact from ${name}`,
      html: emailHtml,
    });

    if (error) {
      console.error("Resend API error:", error);
      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    console.log("Email sent successfully:", data?.id);
    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to send message" },
      { status: 500 }
    );
  }
}
