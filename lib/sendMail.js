const service = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const template = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

export const mailReady = Boolean(service && template && publicKey);

export async function sendMail(params) {
  const emailjs = (await import("@emailjs/browser")).default; // loaded only when someone submits
  return emailjs.send(service, template, params, { publicKey });
}
