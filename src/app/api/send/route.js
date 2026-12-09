import { NextResponse } from "next/server";
import { Resend } from "resend";

const EMAIL_REGEX = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

function escapeHtml(value) {
    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

export async function POST(req) {
    const apiKey = process.env.RESEND_API_KEY;
    const recipientEmail = process.env.CONTACT_EMAIL || process.env.FROM_EMAIL;
    const senderAddress = process.env.RESEND_FROM_ADDRESS || "Portfolio Contact <onboarding@resend.dev>";

    if (!apiKey || !recipientEmail) {
        return NextResponse.json(
            { error: "Email service is not configured." },
            { status: 500 }
        );
    }

    let body;
    try {
        body = await req.json();
    } catch {
        return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
    }

    // Silently drop automated bot submissions that fill the hidden honeypot field
    if (body?.website) {
        return NextResponse.json({ status: "sent" });
    }

    const email = (body?.email || "").trim();
    const subject = (body?.subject || "").trim();
    const message = (body?.message || "").trim();

    if (
        !EMAIL_REGEX.test(email) ||
        !subject ||
        !message ||
        subject.length > 150 ||
        message.length > 4000
    ) {
        return NextResponse.json(
            { error: "Please provide a valid email, subject (<=150 chars), and message (<=4000 chars)." },
            { status: 400 }
        );
    }

    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message);

    const resend = new Resend(apiKey);

    try {
        const { data, error } = await resend.emails.send({
            from: senderAddress,
            to: [recipientEmail],
            reply_to: email,
            subject: `[Portfolio] ${subject}`,
            text: `New Portfolio Contact Message\n\nFrom: ${email}\nSubject: ${subject}\n\n${message}`,
            html: `
                <div style="font-family: Arial, sans-serif; font-size: 15px; color: #18181b; line-height: 1.6;">
                    <h2 style="color: #0891b2; margin-bottom: 8px;">New Portfolio Contact Message</h2>
                    <p style="margin: 4px 0;"><strong>From:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
                    <p style="margin: 4px 0 16px;"><strong>Subject:</strong> ${safeSubject}</p>
                    <div style="background-color: #f4f4f5; border-radius: 8px; padding: 16px; white-space: pre-wrap;">${safeMessage}</div>
                    <hr style="margin: 24px 0; border-color: #e4e4e7;" />
                    <p style="font-size: 12px; color: #71717a;">Hit <strong>Reply</strong> in your email client to respond directly to ${safeEmail}.</p>
                </div>
            `,
        });

        if (error) {
            console.error("Resend API error:", error);
            return NextResponse.json(
                { error: "Failed to deliver email via Resend." },
                { status: 502 }
            );
        }

        return NextResponse.json({ id: data?.id, status: "sent" });
    } catch (error) {
        console.error("Unexpected error sending email:", error);
        return NextResponse.json(
            { error: "Internal error while trying to send email." },
            { status: 500 }
        );
    }
}
