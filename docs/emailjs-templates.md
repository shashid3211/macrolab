# MacroLab EmailJS templates

Create two templates in the same EmailJS account:

1. **Admin notification** — sends every website enquiry to `contact@macrolab.net.in`.
2. **Visitor auto-reply** — confirms receipt to the visitor. It is optional at runtime; failure to send it does not cancel a successful admin notification.

## Template 1 — Admin notification

Suggested name: `MacroLab — Admin Enquiry Notification`

EmailJS settings:
- **To Email:** `{{to_email}}`
- **From Name:** `MacroLab Website`
- **From Email:** use the sender address verified/connected in your EmailJS account
- **Reply To:** `{{reply_to}}`
- **Subject:** `[MacroLab Website] {{category}} — {{from_name}}`

HTML body:

```html
<div style="margin:0;padding:32px 12px;background:#f3f6fb;font-family:Arial,Helvetica,sans-serif;color:#172033;">
  <div style="max-width:680px;margin:0 auto;background:#fff;border:1px solid #e3e9f2;border-radius:16px;overflow:hidden;">
    <div style="padding:24px 28px;background:#102b64;color:#fff;">
      <div style="font-size:12px;letter-spacing:2px;font-weight:bold;color:#9fe8ff;">MACROLAB · WEBSITE</div>
      <h1 style="margin:12px 0 4px;font-size:24px;">New website enquiry</h1>
      <p style="margin:0;color:#d8e6ff;font-size:14px;">A visitor has submitted a request.</p>
    </div>
    <div style="padding:28px;">
      <p style="margin:0 0 18px;font-size:13px;color:#64748b;">Enquiry category: <strong style="color:#1759a6;">{{category}}</strong></p>
      <table role="presentation" style="width:100%;border-collapse:collapse;font-size:14px;">
        <tr><td style="padding:11px 0;color:#64748b;width:145px;border-bottom:1px solid #edf0f5;">Name</td><td style="padding:11px 0;font-weight:bold;border-bottom:1px solid #edf0f5;">{{from_name}}</td></tr>
        <tr><td style="padding:11px 0;color:#64748b;border-bottom:1px solid #edf0f5;">Email</td><td style="padding:11px 0;border-bottom:1px solid #edf0f5;"><a href="mailto:{{from_email}}" style="color:#1764a4;">{{from_email}}</a></td></tr>
        <tr><td style="padding:11px 0;color:#64748b;border-bottom:1px solid #edf0f5;">Phone</td><td style="padding:11px 0;border-bottom:1px solid #edf0f5;">{{phone_number}}</td></tr>
        <tr><td style="padding:11px 0;color:#64748b;border-bottom:1px solid #edf0f5;">Form source</td><td style="padding:11px 0;border-bottom:1px solid #edf0f5;">{{form_source}}</td></tr>
        <tr><td style="padding:11px 0;color:#64748b;">Website</td><td style="padding:11px 0;"><a href="{{site_url}}" style="color:#1764a4;">{{site_url}}</a></td></tr>
      </table>
      <h2 style="margin:26px 0 10px;font-size:16px;">Message / request details</h2>
      <div style="padding:16px;background:#f5f8fc;border:1px solid #e8edf5;border-radius:10px;font-size:14px;line-height:1.7;white-space:pre-wrap;">{{message}}</div>
      <p style="margin:24px 0 0;font-size:12px;color:#8792a5;">Use Reply to respond directly to the visitor.</p>
    </div>
  </div>
</div>
```

## Template 2 — Visitor auto-reply

Suggested name: `MacroLab — Visitor Enquiry Confirmation`

EmailJS settings:
- **To Email:** `{{visitor_email}}`
- **From Name:** `MacroLab Admissions`
- **From Email:** use the sender address verified/connected in your EmailJS account
- **Reply To:** `contact@macrolab.net.in`
- **Subject:** `We received your MacroLab enquiry`

HTML body:

```html
<div style="margin:0;padding:32px 12px;background:#f3f6fb;font-family:Arial,Helvetica,sans-serif;color:#172033;">
  <div style="max-width:640px;margin:0 auto;background:#fff;border:1px solid #e3e9f2;border-radius:16px;overflow:hidden;">
    <div style="padding:25px 28px;background:#102b64;color:#fff;">
      <div style="font-size:12px;letter-spacing:2px;font-weight:bold;color:#9fe8ff;">MACROLAB · ADVANCED PROGRAMS</div>
      <h1 style="margin:12px 0 4px;font-size:24px;">Thank you, {{visitor_name}}.</h1>
      <p style="margin:0;color:#d8e6ff;font-size:14px;">We've received your request.</p>
    </div>
    <div style="padding:28px;">
      <p style="font-size:15px;line-height:1.7;">Thank you for contacting MacroLab. Our team has received your enquiry and will review the details. We will get in touch using the contact information you provided.</p>
      <div style="margin:22px 0;padding:16px;background:#f5f8fc;border:1px solid #e8edf5;border-radius:10px;">
        <p style="margin:0 0 8px;font-size:12px;color:#64748b;">REQUEST TYPE</p>
        <p style="margin:0 0 14px;font-weight:bold;">{{category}}</p>
        <p style="margin:0 0 8px;font-size:12px;color:#64748b;">YOUR SUBMITTED DETAILS</p>
        <div style="font-size:14px;line-height:1.7;white-space:pre-wrap;">{{message}}</div>
      </div>
      <p style="font-size:14px;line-height:1.7;">For additional information, reply to this email or contact <a href="mailto:contact@macrolab.net.in" style="color:#1764a4;">contact@macrolab.net.in</a>.</p>
      <p style="margin-top:26px;font-size:14px;">Regards,<br><strong>MacroLab Admissions Team</strong></p>
      <p style="margin-top:22px;font-size:12px;"><a href="{{site_url}}" style="color:#1764a4;">macrolab.net.in</a></p>
    </div>
  </div>
</div>
```

## Variables supplied by the website

Both templates receive:
- `to_name`, `to_email`
- `from_name`, `from_email`
- `phone_number`
- `category` — Advanced Programs Enquiry, Curriculum Download Request, or Curriculum Advisor Registration
- `message` — program selection and submitted request/message
- `form_source`
- `site_url`
- `reply_to`

The visitor auto-reply additionally receives:
- `visitor_name`
- `visitor_email`
- `visitor_reply_to`

## Environment variables

Set these in local `.env` and the production runtime:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_ADMIN_TEMPLATE_ID=your_admin_notification_template_id
VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID=your_visitor_auto_reply_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
VITE_EMAILJS_TO_EMAIL=contact@macrolab.net.in
```

The app also accepts the legacy `VITE_EMAILJS_TEMPLATE_ID` as an alias for the admin template ID.

## Setup and testing checklist

1. Connect and verify the sender email service in EmailJS.
2. Set Admin Notification **To Email** to `{{to_email}}` and **Reply To** to `{{reply_to}}`.
3. Set Visitor Auto-Reply **To Email** to `{{visitor_email}}`.
4. Use the EmailJS account's verified sender address as **From Email**. Never use the visitor's email as the sender.
5. Add all five environment values, restart the dev server, and add the same values to production environment configuration.
6. Test contact enquiry, curriculum download, and advisor registration.
7. Confirm the admin email reaches `contact@macrolab.net.in` and the visitor receives the confirmation.

The EmailJS public key is intended for browser use. Never expose SMTP passwords or private provider credentials in Vite variables. The website treats the admin notification as primary; a visitor auto-reply failure is logged but does not discard an enquiry already delivered to MacroLab.
