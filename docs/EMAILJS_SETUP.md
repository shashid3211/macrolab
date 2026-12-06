# EmailJS setup for MacroLab enquiries

MacroLab uses one EmailJS service and one notification template for both website contact form submissions and curriculum advisor registrations. Both event types are sent to both administrator inboxes.

## 1. Create an EmailJS account and connect a sender

1. Open https://www.emailjs.com/ and create an account.
2. Open Email Services and add the mailbox/provider MacroLab will send from.
3. Complete its authorization and send a test email from the EmailJS service.
4. Copy the Service ID.

For production, EmailJS recommends a transactional email provider for higher-volume sending. A connected personal mailbox is suitable for low-volume testing or very low-volume use.

## 2. Create one notification template

1. Open Email Templates and create a template, for example `MacroLab Website Enquiry`.
2. Configure these fields:

| Template field | Value |
|---|---|
| To Email | `{{to_email}}` |
| CC | `macrolabtech.bgm@gmail.com` |
| From Name | `MacroLab Website` |
| From Email | Keep the connected service's default sender |
| Reply-To | `{{reply_to}}` |
| Subject | `New MacroLab enquiry: {{category}}` |

The application passes `to_email=contact@macrolab.net.in`. Configure the Gmail address in the template CC field, rather than relying on a comma-separated To value.

Suggested body:

```
New enquiry received from the MacroLab website.

Type: {{category}}
Source: {{form_source}}
Name: {{from_name}}
Email: {{from_email}}
Mobile: {{phone_number}}

Message:
{{message}}

Website: {{site_url}}

Reply to this enquiry using the Reply button; replies should go to {{reply_to}}.
```

3. Save the template and copy its Template ID.

## 3. Configure the application

Set these in the frontend build environment:

- `VITE_EMAILJS_SERVICE_ID` = copied Service ID
- `VITE_EMAILJS_TEMPLATE_ID` = copied Template ID
- `VITE_EMAILJS_PUBLIC_KEY` = EmailJS Account > General > Public Key
- `VITE_EMAILJS_TO_EMAIL` = `contact@macrolab.net.in`

The application defaults the last value to `contact@macrolab.net.in`. Vite variables are embedded in the browser bundle; never put EmailJS private keys or mailbox passwords in Vite variables or frontend code.

## 4. Restrict and test

1. In EmailJS security settings, allow the production website domain (and staging domain while testing).
2. Add the environment values to the build environment and rebuild the frontend.
3. Submit a test contact form enquiry.
4. Start a curriculum advisor registration.
5. Confirm both notifications arrive at:
   - contact@macrolab.net.in
   - macrolabtech.bgm@gmail.com
6. Reply to a test notification and confirm the reply goes to the enquiry sender.

Do not consider email delivery production-ready until both tests succeed. If delivery fails, inspect EmailJS Email History and the browser console.

## Template variables expected by the current application

`to_name`, `to_email`, `from_name`, `from_email`, `phone_number`, `category`, `message`, `form_source`, `site_url`, `reply_to`.

The same template supports both enquiry types. The `category` and `form_source` values distinguish them.
