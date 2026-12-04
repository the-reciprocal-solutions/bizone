// Every form on the page (Book-a-call section + pop-up) submits through here to the Google Sheet
// (Google Apps Script web app). Set VITE_ENQUIRY_ENDPOINT in .env to the web-app URL (see google-apps-script/SETUP.md).
const ENDPOINT = import.meta.env.VITE_ENQUIRY_ENDPOINT;

// Preview pages on claude.ai run in a sandbox that blocks requests to other websites, so the form cannot
// reach Google from there. On thebizone.com (or any normal host) this is false and the form sends normally.
export const IS_SANDBOX_PREVIEW = /claudeusercontent\.com$|claude\.ai$/.test(window.location.hostname);

export async function submitEnquiry(values, formName = "Enquiry form") {
  const payload = {
    name: values.name.trim(),
    phone: `${values.countryCode} ${values.phone.replace(/\D/g, "")}`,
    company: values.company.trim(),
    email: values.email.trim(),
    currentSystem: values.currentSystem,
    callTime: values.callTime,
    message: values.message.trim(),
    consent: values.agree,
    website: values.website || "", // hidden spam trap
    form: formName, // which form: Book-a-call section or which pop-up
    source: "thebizone.com",
    page: window.location.href,
    submittedAt: new Date().toISOString(),
  };

  if (IS_SANDBOX_PREVIEW) {
    const err = new Error("Preview sandbox blocks sending");
    err.preview = true;
    throw err;
  }

  if (!ENDPOINT) {
    // No endpoint configured yet: log so developers can see the payload during development.
    console.warn("VITE_ENQUIRY_ENDPOINT is not set. Enquiry not sent:", payload);
    return payload;
  }

  // Sent as text/plain so the browser makes a "simple" request that Google Apps Script accepts (no CORS preflight).
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error(`Enquiry failed: ${res.status}`);
  const result = await res.json().catch(() => ({ ok: true }));
  if (result.ok === false) throw new Error(result.error || "Enquiry rejected");
  return result;
}
