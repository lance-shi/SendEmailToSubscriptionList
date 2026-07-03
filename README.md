# Resend Email Sender

This small tool sends the book promotion email directly through Resend.

It was created because emails sent through some email marketing platforms can easily land in Junk/Spam. Using Resend directly gives us a simpler, cleaner sending path from the verified sender domain.

## Setup

Create a `.env` file with:

```env
RESEND_API_KEY="your_resend_api_key"
EMAIL_FROM="Lance@askwithinfortune.com"
```

## Send a Test Email

```powershell
node send-test-email.mjs
```

The current script sends one test email to `Lanceyshi@gmail.com`.

## Notes

- `.env` is ignored by git because it contains secrets.
- `subscriptionslist` is ignored by git because it contains private recipient data.
- For best deliverability, make sure the sending domain is verified in Resend with SPF, DKIM, and DMARC configured.
