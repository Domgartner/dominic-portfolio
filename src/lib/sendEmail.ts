import { links } from "@/content/site";

export type Message = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const service = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const template = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const key = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

/**
 * Sends through EmailJS, the service the previous site used. Until its keys
 * are set (see .env.example), it opens the visitor's own email app instead.
 */
export async function sendEmail(message: Message): Promise<"sent" | "opened"> {
  if (!service || !template || !key) {
    const missing = [
      !service && "NEXT_PUBLIC_EMAILJS_SERVICE_ID",
      !template && "NEXT_PUBLIC_EMAILJS_TEMPLATE_ID",
      !key && "NEXT_PUBLIC_EMAILJS_PUBLIC_KEY",
    ].filter(Boolean);
    console.error(
      `Contact form: opening the email app because these are not set: ${missing.join(", ")}`,
    );
    const body = `${message.message}\n\n${message.name}\n${message.email}`;
    window.location.href = `mailto:${links.email}?subject=${encodeURIComponent(message.subject)}&body=${encodeURIComponent(body)}`;
    return "opened";
  }
  const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: service,
      template_id: template,
      user_id: key,
      template_params: message,
    }),
  });
  if (!response.ok)
    throw new Error(
      `EmailJS answered ${response.status}: ${await response.text()}`,
    );
  return "sent";
}

const COUNT = "emailCount";
const SINCE = "emailCountTimestamp";
const HOUR = 60 * 60 * 1000;
export const EMAILS_PER_HOUR = 2;

export function recentEmails() {
  const since = Number(localStorage.getItem(SINCE));
  return Date.now() - since < HOUR ? Number(localStorage.getItem(COUNT)) : 0;
}

export function countEmail() {
  const count = recentEmails() + 1;
  localStorage.setItem(COUNT, String(count));
  localStorage.setItem(SINCE, String(Date.now()));
}
