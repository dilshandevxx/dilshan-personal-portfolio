import "server-only";
import { request } from "node:https";
import { randomBytes } from "node:crypto";
import { fetchReport } from "./vercel";
import { accessToken, settings, saveSettings } from "./storage";
import type { Report } from "./types";

// Keep the token-bearing Telegram path out of Next fetch instrumentation.
function telegram<T>(token: string, method: "getMe" | "getUpdates" | "sendMessage", body = {}): Promise<T> {
  return new Promise((resolve, reject) => {
    const fail = () => reject(new Error("Telegram request failed"));
    const req = request({
      hostname: "api.telegram.org", path: `/bot${token}/${method}`, method: "POST",
      headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(12000),
    }, res => {
      let text = "";
      res.setEncoding("utf8");
      res.on("data", chunk => { text += chunk; });
      res.on("error", fail);
      res.on("end", () => {
        try {
          const data = JSON.parse(text);
          if (res.statusCode === 200 && data.ok) resolve(data.result);
          else fail();
        } catch { fail(); }
      });
    });
    req.on("error", fail);
    req.end(JSON.stringify(body));
  });
}

export async function startPairing(token: string) {
  if (!/^\d{5,16}:[A-Za-z0-9_-]{25,100}$/.test(token)) throw new Error("Invalid token");
  const { username } = await telegram<{ username: string }>(token, "getMe");
  if (!/^[A-Za-z0-9_]+$/.test(username)) throw new Error("Invalid bot");
  const entry = await settings();
  entry.value.pending = {
    token, username, nonce: randomBytes(24).toString("base64url"), expires: Date.now() + 600000,
  };
  await saveSettings(entry);
}

type Update = { message?: { text?: string; chat: { id: number; type: string }; from?: { id: number } } };

export async function confirmPairing() {
  const entry = await settings();
  const pending = entry.value.pending;
  if (!pending || pending.expires < Date.now()) return false;
  const { token, username, nonce } = pending;
  const updates = await telegram<Update[]>(token, "getUpdates", { limit: 100, timeout: 0 });
  const match = updates.find(({ message: m }) =>
    m?.chat.type === "private" && m.from?.id === m.chat.id && m.text === "/start " + nonce
  );
  if (!match?.message) return false;
  entry.value.bot = { username, token, chatId: match.message.chat.id };
  delete entry.value.pending;
  await saveSettings(entry);
  return true;
}

export function digest(report: Report) {
  const top = (pattern: RegExp) => report.pages.find(r => pattern.test(r.label));
  const project = top(/^\/(?:portfolio\/)?projects\/[a-z0-9-]+\/?$/i);
  const post = top(/^\/(?:portfolio\/)?(?:blog|notes)\/[a-z0-9-]+\/?$/i);
  const date = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { timeZone: "UTC", day: "numeric", month: "short" });
  return [
    "heydilshan.me · Weekly traffic",
    date(report.trend[0].label) + " – " + date(report.asOf) + " UTC",
    `${report.visitors} visitors · ${report.pageviews} page views`,
    project && `Top project · ${project.label} (${project.pageviews} views)`,
    post && `Top writing · ${post.label} (${post.pageviews} views)`,
    report.countries[0] && "Top country · " + report.countries[0].label,
    report.devices[0] && "Top device · " + report.devices[0].label,
    "https://heydilshan.me/admin?view=analytics",
  ].filter(Boolean).join("\n");
}

export async function sendWeeklyReport() {
  const entry = await settings();
  const { bot } = entry.value;
  const token = accessToken(entry.value);
  if (!bot || !token) return "not-connected";
  const now = new Date();
  // The seven complete UTC days before Monday. Never send a stale snapshot as a new report.
  const end = new Date(now.setUTCHours(0, 0, 0, 0) - 1);
  const delivery = end.toISOString().slice(0, 10);
  if (entry.value.lastDelivery === delivery) return "already-sent";
  const report = await fetchReport(token, 7, end);
  // A revision-checked claim prevents duplicate deliveries from concurrent cron requests.
  entry.value.lastDelivery = delivery;
  await saveSettings(entry);
  try {
    await telegram(bot.token, "sendMessage", {
      chat_id: bot.chatId, text: digest(report), link_preview_options: { is_disabled: true },
    });
  } catch {
    const latest = await settings();
    if (latest.value.lastDelivery === delivery) {
      delete latest.value.lastDelivery;
      await saveSettings(latest);
    }
    throw new Error("Delivery failed");
  }
  return "sent";
}
