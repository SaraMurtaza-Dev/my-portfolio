import { NextResponse } from 'next/server';
import { Resend } from 'resend';

// Basic email format validation
function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Simple HTML escaping to prevent injection in email clients
function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, topic, message, honeypot } = body;

    // Spam honeypot check: If the hidden honeypot field is filled, silently ignore
    if (honeypot) {
      return NextResponse.json({ success: true, message: 'Message sent successfully.' }, { status: 200 });
    }

    // Input Validation
    if (!name || typeof name !== 'string' || name.trim().length === 0) {
      return NextResponse.json(
        { error: 'Please provide your name.' },
        { status: 400 }
      );
    }

    if (!email || typeof email !== 'string' || !isValidEmail(email.trim())) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    if (!message || typeof message !== 'string' || message.trim().length < 5) {
      return NextResponse.json(
        { error: 'Please provide a message with at least 5 characters.' },
        { status: 400 }
      );
    }

    const cleanName = name.trim().slice(0, 100);
    const cleanEmail = email.trim().slice(0, 150);
    const cleanTopic = typeof topic === 'string' && topic.trim() ? topic.trim().slice(0, 100) : 'General Inquiry';
    const cleanMessage = message.trim().slice(0, 5000);

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error('RESEND_API_KEY is not configured in environment variables.');
      return NextResponse.json(
        { error: 'The email service is not yet configured. Please set RESEND_API_KEY in .env.local.' },
        { status: 500 }
      );
    }

    const recipientEmail = process.env.CONTACT_TO_EMAIL || 's.murtaza.dev@gmail.com';

    const resend = new Resend(apiKey);

    const emailSubject = `[Portfolio] ${cleanTopic} from ${cleanName}`;

    const textContent = `
New Inquiry from your Portfolio:
--------------------------------
Name: ${cleanName}
Email: ${cleanEmail}
Topic: ${cleanTopic}

Message:
${cleanMessage}

--------------------------------
Submitted at: ${new Date().toISOString()}
    `.trim();

    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #F4F4F5; margin: 0; padding: 24px; color: #18181B; }
    .card { max-width: 600px; margin: 0 auto; background: #FFFFFF; border-radius: 12px; border: 1px solid #E4E4E7; overflow: hidden; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05); }
    .header { background: #18181B; color: #FFFFFF; padding: 24px; }
    .header h1 { margin: 0; font-size: 20px; font-weight: 600; letter-spacing: -0.02em; }
    .header p { margin: 6px 0 0; font-size: 13px; color: #A1A1AA; }
    .content { padding: 28px 24px; }
    .meta-row { display: flex; margin-bottom: 12px; font-size: 14px; }
    .meta-label { width: 90px; font-weight: 600; color: #71717A; text-transform: uppercase; font-size: 11px; letter-spacing: 0.05em; padding-top: 3px; }
    .meta-val { color: #18181B; font-weight: 500; }
    .message-box { margin-top: 20px; padding: 18px; background: #F9FAF4; border-radius: 8px; border-left: 4px solid #F9A66C; font-size: 15px; line-height: 1.6; color: #27272A; white-space: pre-wrap; word-break: break-word; }
    .footer { padding: 18px 24px; background: #FAFAFA; border-top: 1px solid #E4E4E7; font-size: 12px; color: #71717A; }
    .btn { display: inline-block; margin-top: 16px; padding: 10px 18px; background: #F9A66C; color: #18181B; font-weight: 600; font-size: 13px; text-decoration: none; border-radius: 6px; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <h1>New Portfolio Inquiry</h1>
      <p>Direct message sent via your portfolio contact form</p>
    </div>
    <div class="content">
      <div class="meta-row">
        <span class="meta-label">From:</span>
        <span class="meta-val"><strong>${escapeHtml(cleanName)}</strong> &lt;${escapeHtml(cleanEmail)}&gt;</span>
      </div>
      <div class="meta-row">
        <span class="meta-label">Topic:</span>
        <span class="meta-val">${escapeHtml(cleanTopic)}</span>
      </div>
      <div class="meta-row">
        <span class="meta-label">Time:</span>
        <span class="meta-val">${new Date().toLocaleString('en-US', { timeZone: 'Asia/Karachi' })} (PKT)</span>
      </div>

      <div class="message-box">${escapeHtml(cleanMessage)}</div>

      <a href="mailto:${escapeHtml(cleanEmail)}?subject=Re: ${encodeURIComponent(emailSubject)}" class="btn">Reply to ${escapeHtml(cleanName)}</a>
    </div>
    <div class="footer">
      This email was received via the contact pipeline on your personal portfolio website.
    </div>
  </div>
</body>
</html>
    `.trim();

    const { data, error } = await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: [recipientEmail],
      replyTo: cleanEmail,
      subject: emailSubject,
      text: textContent,
      html: htmlContent,
    });

    if (error) {
      console.error('Resend delivery error:', error);
      return NextResponse.json(
        { error: error.message || 'Failed to send message via email provider.' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true, message: 'Message sent successfully!', id: data?.id },
      { status: 200 }
    );
  } catch (err: unknown) {
    console.error('API Contact error:', err);
    const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred.';
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}
