import { Resend } from 'resend';

export interface ContactRequestPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
}

export interface ContactServiceResult {
  status: number;
  body: {
    id?: string;
    accepted?: boolean;
    error?: string;
    code?: string;
  };
}

const MAX_NAME_LENGTH = 120;
const MAX_EMAIL_LENGTH = 254;
const MAX_MESSAGE_LENGTH = 4000;
const CONTACT_RATE_LIMIT_MAX = 5;
const CONTACT_RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

const FROM_ADDRESS = 'Christian Saccani Website <contact@christiansaccani.com>';
const TO_ADDRESSES = ['info@christiansaccani.com'];
const EMAIL_SUBJECT = 'New website inquiry / Nuova richiesta dal sito';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

interface RateBucket {
  count: number;
  resetAt: number;
}

const ipBuckets = new Map<string, RateBucket>();

function checkAndIncrementRateLimit(clientKey: string): boolean {
  const now = Date.now();
  if (ipBuckets.size > 1000) {
    for (const [key, bucket] of ipBuckets.entries()) {
      if (bucket.resetAt <= now) {
        ipBuckets.delete(key);
      }
    }
  }

  const existing = ipBuckets.get(clientKey);
  if (!existing || existing.resetAt <= now) {
    ipBuckets.set(clientKey, { count: 1, resetAt: now + CONTACT_RATE_LIMIT_WINDOW_MS });
    return true;
  }

  if (existing.count >= CONTACT_RATE_LIMIT_MAX) {
    return false;
  }

  existing.count += 1;
  return true;
}

function stripHeaderControlChars(value: string): string {
  return value.replace(/[\r\n\0]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildEmailHtml(name: string, email: string, message: string): string {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, '<br />');

  return `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#0f172a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#e2e8f0;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;margin:0 auto;background-color:#020617;border:1px solid #1e293b;border-radius:12px;overflow:hidden;">
      <tr>
        <td style="padding:24px 28px;border-bottom:1px solid #1e293b;background-color:#0f172a;">
          <p style="margin:0 0 6px 0;font-size:11px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;color:#22d3ee;">
            christiansaccani.com
          </p>
          <h1 style="margin:0;font-size:20px;font-weight:700;color:#ffffff;">
            New Website Inquiry / Nuova richiesta dal sito
          </h1>
        </td>
      </tr>
      <tr>
        <td style="padding:28px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="margin-bottom:20px;border-collapse:collapse;">
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #1e293b;width:110px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#94a3b8;">
                Name
              </td>
              <td style="padding:10px 0;border-bottom:1px solid #1e293b;font-size:15px;color:#ffffff;">
                ${safeName}
              </td>
            </tr>
            <tr>
              <td style="padding:10px 0;border-bottom:1px solid #1e293b;width:110px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#94a3b8;">
                Email
              </td>
              <td style="padding:10px 0;border-bottom:1px solid #1e293b;font-size:15px;">
                <a href="mailto:${safeEmail}" style="color:#22d3ee;text-decoration:none;">${safeEmail}</a>
              </td>
            </tr>
          </table>
          <p style="margin:0 0 8px 0;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#94a3b8;">
            Message
          </p>
          <div style="padding:16px 18px;background-color:#0f172a;border:1px solid #1e293b;border-radius:8px;font-size:14px;line-height:1.6;color:#e2e8f0;">
            ${safeMessage}
          </div>
        </td>
      </tr>
      <tr>
        <td style="padding:16px 28px;border-top:1px solid #1e293b;font-size:12px;color:#64748b;">
          Reply directly to this email to respond to ${safeName} (${safeEmail}).
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

export async function handleContactRequest(
  payload: ContactRequestPayload,
  clientKey: string
): Promise<ContactServiceResult> {
  if (!checkAndIncrementRateLimit(clientKey)) {
    console.warn('[contact] Rate limit exceeded for client');
    return {
      status: 429,
      body: { error: 'Too many requests. Please try again later.', code: 'RATE_LIMIT_EXCEEDED' },
    };
  }

  const rawName = payload?.name;
  const rawEmail = payload?.email;
  const rawMessage = payload?.message;

  if (
    typeof rawName !== 'string' ||
    typeof rawEmail !== 'string' ||
    typeof rawMessage !== 'string'
  ) {
    return {
      status: 400,
      body: { error: 'Invalid input format.', code: 'INVALID_INPUT' },
    };
  }

  const name = stripHeaderControlChars(rawName);
  const email = stripHeaderControlChars(rawEmail);
  const message = rawMessage.trim();

  if (name.length === 0 || name.length > MAX_NAME_LENGTH) {
    return {
      status: 400,
      body: { error: 'Please provide a valid name.', code: 'INVALID_NAME' },
    };
  }

  if (
    email.length === 0 ||
    email.length > MAX_EMAIL_LENGTH ||
    !EMAIL_REGEX.test(email)
  ) {
    return {
      status: 400,
      body: { error: 'Please provide a valid email address.', code: 'INVALID_EMAIL' },
    };
  }

  if (message.length === 0 || message.length > MAX_MESSAGE_LENGTH) {
    return {
      status: 400,
      body: { error: 'Please provide a valid message.', code: 'INVALID_MESSAGE' },
    };
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.error('[contact] Server configuration error: RESEND_API_KEY is missing.');
    return {
      status: 500,
      body: { error: 'Email service is not configured.', code: 'MISSING_API_KEY' },
    };
  }

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: FROM_ADDRESS,
      to: TO_ADDRESSES,
      replyTo: email,
      subject: EMAIL_SUBJECT,
      html: buildEmailHtml(name, email, message),
      text: `New website inquiry / Nuova richiesta dal sito\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
    });

    if (error || !data?.id) {
      console.error('[contact] Resend API rejected email:', {
        name: error?.name || 'ResendError',
        statusCode: error?.statusCode ?? 500,
        message: error?.message || 'Missing email ID from Resend response',
      });
      return {
        status: 500,
        body: { error: 'Failed to send email.', code: 'RESEND_REJECTED' },
      };
    }

    return {
      status: 200,
      body: {
        id: data.id,
        accepted: true,
      },
    };
  } catch (err: unknown) {
    const errObj = err as { name?: string; statusCode?: number; message?: string };
    console.error('[contact] Unexpected error while calling Resend:', {
      name: errObj?.name || 'Error',
      statusCode: errObj?.statusCode,
      message: errObj?.message || 'Unknown error',
    });
    return {
      status: 500,
      body: { error: 'Failed to send email.', code: 'SERVER_ERROR' },
    };
  }
}
