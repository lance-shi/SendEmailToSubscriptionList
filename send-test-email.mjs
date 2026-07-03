import { readFile } from "node:fs/promises";

const TEST_TO = "Lanceyshi@gmail.com";
const SUBJECT = "Your free Kindle copy is available now";
const HERO_IMAGE_PATH = "C:/Users/Lance/Pictures/linkedin book promotion.png";
const LOGO_IMAGE_PATH = "C:/Users/Lance/Pictures/askwithin logo.png";

function parseEnv(contents) {
  return Object.fromEntries(
    contents
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith("#"))
      .map((line) => {
        const index = line.indexOf("=");
        const key = line.slice(0, index).trim();
        const value = line
          .slice(index + 1)
          .trim()
          .replace(/^['"]|['"]$/g, "");
        return [key, value];
      }),
  );
}

async function loadEnv() {
  const env = parseEnv(await readFile(".env", "utf8"));
  return {
    apiKey: env.RESEND_API_KEY,
    from: env.EMAIL_FROM,
  };
}

async function attachment(path, filename, contentType, contentId) {
  const content = await readFile(path);
  return {
    filename,
    content: content.toString("base64"),
    content_type: contentType,
    content_id: contentId,
  };
}

function htmlTemplate() {
  return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${SUBJECT}</title>
  </head>
  <body style="margin:0;padding:0;background:#f3eadc;font-family:Arial,Helvetica,sans-serif;color:#1f1207;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">
      The Kindle ebook is now available for free on Amazon for the next 5 days.
    </div>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f3eadc;margin:0;padding:0;">
      <tr>
        <td align="center" style="padding:0;">
          <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="width:100%;max-width:600px;background:#e9deca;">
            <tr>
              <td style="padding:26px 46px 24px;border-bottom:1px solid #8e806e;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                  <tr>
                    <td align="left" style="vertical-align:middle;">
                      <img src="cid:askwithin-logo" width="112" alt="AskWithin Fortune" style="display:block;border:0;max-width:112px;height:auto;">
                    </td>
                    <td align="right" style="font-size:14px;font-weight:700;color:#2d1606;vertical-align:middle;">
                      Launch a real website with AI
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
            <tr>
              <td style="padding:0;">
                <img src="cid:book-promotion" width="600" alt="Launch a Real Website with AI" style="display:block;width:100%;max-width:600px;height:auto;border:0;">
              </td>
            </tr>
            <tr>
              <td style="padding:34px 46px 12px;">
                <div style="font-size:18px;line-height:1.4;font-weight:700;color:#1f1207;">
                  Your free Kindle copy is available now
                </div>
                <div style="height:1px;background:#8e806e;margin:18px 0 34px;"></div>
                <h1 style="margin:0 0 34px;font-size:32px;line-height:1.2;color:#2d1606;">Hey there!</h1>
                <p style="margin:0 0 16px;font-size:16px;line-height:1.55;">Thank you again for your interest in my book, <em>Launch a Real Website with AI</em>.</p>
                <p style="margin:0 0 16px;font-size:16px;line-height:1.55;">The Kindle ebook is now available for free on Amazon for the next 5 days as part of the Amazon free promotion.</p>
                <p style="margin:0 0 16px;font-size:16px;line-height:1.55;">You can get it here:</p>
                <p style="margin:0 0 16px;font-size:16px;line-height:1.55;">
                  US Amazon:<br>
                  <a href="https://www.amazon.com/dp/B0GX2WQG5D" style="color:#1f1207;text-decoration:underline;">https://www.amazon.com/dp/B0GX2WQG5D</a>
                </p>
                <p style="margin:0 0 16px;font-size:16px;line-height:1.55;">
                  Australia Amazon:<br>
                  <a href="https://www.amazon.com.au/dp/B0GX2WQG5D" style="color:#1f1207;text-decoration:underline;">https://www.amazon.com.au/dp/B0GX2WQG5D</a>
                </p>
                <p style="margin:0 0 16px;font-size:16px;line-height:1.55;">This book is a practical beginner's guide for people who want to use AI coding tools to build and launch a real website, even if they are not technical.</p>
                <p style="margin:0 0 16px;font-size:16px;line-height:1.55;">It walks through the full process step by step, including planning the website, prompting AI coding agents, understanding pages and routes, handling errors, testing, and finally getting the site live.</p>
                <p style="margin:0 0 16px;font-size:16px;line-height:1.55;">Hope you find it useful. And if you enjoy it, a quick Amazon review would mean a lot and would really help the book reach more readers.</p>
                <p style="margin:0 0 40px;font-size:16px;line-height:1.55;">Thanks again,<br>Lance</p>
                <div style="height:1px;background:#8e806e;margin:24px 0 0;"></div>
              </td>
            </tr>
            <tr>
              <td style="background:#321c0c;padding:36px 46px;color:#ffffff;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                  <tr>
                    <td style="width:50%;vertical-align:top;font-size:16px;font-weight:700;">
                      askwithinfortune.com
                      <div style="margin-top:28px;font-size:13px;font-weight:400;">
                        <a href="https://x.com/shi_lance" style="color:#ffffff;text-decoration:underline;">X</a>
                        <span style="color:#a99581;"> &nbsp;|&nbsp; </span>
                        <a href="https://www.linkedin.com/in/yang-lance-shi-1116b257/" style="color:#ffffff;text-decoration:underline;">LinkedIn</a>
                      </div>
                    </td>
                    <td style="width:50%;vertical-align:top;font-size:13px;line-height:1.45;font-weight:700;">
                      You received this email because you asked for a free copy of this ebook
                      <div style="margin-top:18px;font-weight:400;color:#ffffff;">
                        Please do not respond to this email.
                      </div>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}

function textTemplate() {
  return `${SUBJECT}

Hey there!

Thank you again for your interest in my book, Launch a Real Website with AI.

The Kindle ebook is now available for free on Amazon for the next 5 days as part of the Amazon free promotion.

You can get it here:

US Amazon:
https://www.amazon.com/dp/B0GX2WQG5D

Australia Amazon:
https://www.amazon.com.au/dp/B0GX2WQG5D

This book is a practical beginner's guide for people who want to use AI coding tools to build and launch a real website, even if they are not technical.

It walks through the full process step by step, including planning the website, prompting AI coding agents, understanding pages and routes, handling errors, testing, and finally getting the site live.

Hope you find it useful. And if you enjoy it, a quick Amazon review would mean a lot and would really help the book reach more readers.

Thanks again,
Lance`;
}

async function sendTestEmail() {
  const { apiKey, from } = await loadEnv();

  if (!apiKey || !from) {
    throw new Error("Missing RESEND_API_KEY or EMAIL_FROM in .env");
  }

  const attachments = await Promise.all([
    attachment(LOGO_IMAGE_PATH, "askwithin-logo.png", "image/png", "askwithin-logo"),
    attachment(HERO_IMAGE_PATH, "book-promotion.png", "image/png", "book-promotion"),
  ]);

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [TEST_TO],
      subject: SUBJECT,
      html: htmlTemplate(),
      text: textTemplate(),
      attachments,
    }),
  });

  const result = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(`Resend API error ${response.status}: ${JSON.stringify(result)}`);
  }

  console.log(`Sent test email to ${TEST_TO}`);
  console.log(`Resend id: ${result.id}`);
}

sendTestEmail().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
