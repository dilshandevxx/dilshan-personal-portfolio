"use server";

import { portfolioProfile } from "@/data/content";

// Bound the number of submissions a single server instance will forward.
let windowStart = 0;
let attempts = 0;

export async function sendContactMessage(form: FormData) {
  const key = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  if (!key || !from) return "unavailable";

  const name = form.get("name");
  const email = form.get("email");
  const message = form.get("message");
  if (
    form.get("website") ||
    typeof name !== "string" || !name.trim() || name.length > 100 || /[\r\n]/.test(name) ||
    typeof email !== "string" || email.length > 254 || !/^[^\s<>,;@]+@[^\s<>,;@]+\.[^\s<>,;@]+$/.test(email) ||
    typeof message !== "string" || !message.trim() || message.length > 4000
  ) return "invalid";

  const now = Date.now();
  if (now - windowStart >= 60_000) {
    windowStart = now;
    attempts = 0;
  }
  if (attempts >= 10) return "busy";
  attempts++;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [portfolioProfile.email],
        reply_to: email,
        subject: "Portfolio inquiry",
        text: `From ${name.trim()} <${email}>\n\n${message.trim()}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (response.ok) {
      const receipt = await response.json();
      if (typeof receipt?.id === "string" && receipt.id.trim()) return "accepted";
    }
  } catch {
    // Keep the visitor's draft intact if the provider cannot confirm submission.
  }
  return "unavailable";
}
