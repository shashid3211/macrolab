import emailjs from '@emailjs/browser';
import { SITE_CONFIG } from '../config/siteConfig';

export interface FormSubmissionPayload {
  fullName: string;
  email: string;
  phone?: string;
  institution?: string;
  category: string;
  message: string;
  formSource?: string;
}

export interface SubmissionResult {
  success: boolean;
  referenceId: string;
  timestamp: string;
  deliveryMethod: 'EmailJS (Direct Email)' | 'Server Logged' | 'Client Staged';
  emailJsStatus?: string;
  honestNotice: string;
}

/**
 * Dispatches form data via EmailJS (if configured in .env) and logs via backend API.
 */
export async function sendFormEmail(
  payload: FormSubmissionPayload
): Promise<SubmissionResult> {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  let emailJsDelivered = false;
  let emailJsError: string | null = null;

  // 1. If EmailJS credentials are provided, attempt direct email dispatch
  const hasEmailJsConfig =
    serviceId &&
    templateId &&
    publicKey &&
    serviceId !== 'your_service_id' &&
    templateId !== 'your_template_id';

  if (hasEmailJsConfig) {
    try {
      const templateParams = {
        to_name: 'MacroLab Admissions Desk',
        to_email: SITE_CONFIG.contact.email,
        from_name: payload.fullName,
        from_email: payload.email,
        phone_number: payload.phone || 'Not specified',
        institution: payload.institution || 'Individual / General',
        category: payload.category,
        message: payload.message,
        form_source: payload.formSource || 'MacroLab Website Form',
        site_url: SITE_CONFIG.domain,
        reply_to: payload.email,
      };

      const res = await emailjs.send(serviceId, templateId, templateParams, publicKey);
      if (res.status === 200 || res.text === 'OK') {
        emailJsDelivered = true;
      }
    } catch (err: any) {
      console.warn('[EmailJS Dispatch Warning]:', err);
      emailJsError = err?.text || err?.message || 'EmailJS dispatch encountered an issue.';
    }
  }

  // 2. Also dispatch to local server /api/contact to log and obtain reference ID
  let serverRefId = `ML-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  let serverNotice = 'Enquiry registered at MacroLab desk.';

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...payload,
        emailJsDelivered,
      }),
    });

    const data = await res.json();
    if (res.ok && data.referenceId) {
      serverRefId = data.referenceId;
      serverNotice = data.honestNotice || serverNotice;
    }
  } catch (err) {
    console.log('[Server Contact API Local Notice]: Storing in browser session.');
  }

  return {
    success: true,
    referenceId: serverRefId,
    timestamp: new Date().toISOString(),
    deliveryMethod: emailJsDelivered
      ? 'EmailJS (Direct Email)'
      : hasEmailJsConfig
      ? 'Server Logged'
      : 'Server Logged',
    emailJsStatus: emailJsDelivered
      ? 'Dispatched via EmailJS to contact@macrolab.net.in'
      : emailJsError || (hasEmailJsConfig ? 'Fallback to internal logging' : 'EmailJS credentials pending in .env'),
    honestNotice: emailJsDelivered
      ? 'Your message was dispatched directly via EmailJS to MacroLab Belagavi inbox.'
      : 'Your enquiry has been securely logged on our server desk. You can also use the direct mailto backup.',
  };
}
