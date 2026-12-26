// Vercel serverless endpoint for the Business Mart footer enquiry form.
// Configure WEB3FORMS_ACCESS_KEY in the Vercel project environment variables.
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ success: false, message: "Method not allowed." });
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY;
  if (!accessKey) return res.status(503).json({ success: false, message: "The contact form is not configured yet. Please try again later." });
  const { name, email, subject, message, botcheck } = req.body || {};
  if (botcheck) return res.status(200).json({ success: true });
  if (typeof name !== "string" || name.trim().length < 2 || name.length > 100 || typeof email !== "string" || email.length > 254 || !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email) || typeof subject !== "string" || subject.trim().length < 3 || subject.length > 150 || typeof message !== "string" || message.trim().length < 10 || message.length > 5000) {
    return res.status(400).json({ success: false, message: "Please check the form fields and try again." });
  }
  try {
    const upstream = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: accessKey, name: name.trim(), email: email.trim(), subject: `Business Mart enquiry: ${subject.trim()}`, message: message.trim(), from_name: "Business Mart" })
    });
    const result = await upstream.json().catch(() => ({}));
    if (!upstream.ok || !result.success) return res.status(502).json({ success: false, message: result.message || result.body?.message || "The email service rejected this enquiry. Please try again later." });
    return res.status(200).json({ success: true });
  } catch {
    return res.status(502).json({ success: false, message: "The email service is temporarily unavailable. Please try again later." });
  }
}
