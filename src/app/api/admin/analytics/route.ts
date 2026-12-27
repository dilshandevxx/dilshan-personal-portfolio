import { isAdmin, sameOrigin } from "../session";
import { accessToken, settings, saveSettings, snapshot, saveReport } from "@/lib/analytics/storage";
import { confirmPairing, startPairing } from "@/lib/analytics/telegram";
import { fetchReport } from "@/lib/analytics/vercel";
import { ranges, type DashboardData } from "@/lib/analytics/types";

function json(data: unknown, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "private, no-store" } });
}

export async function GET(req: Request) {
  if (!(await isAdmin())) return json({ error: "Please sign in again." }, 401);
  const query = new URL(req.url).searchParams;
  const days = ranges.find(n => String(n) === (query.get("days") ?? "7"));
  if (!days) return json({ error: "Invalid date range." }, 400);
  try {
    const [{ value }, saved] = await Promise.all([settings(), snapshot(days)]);
    const token = accessToken(value);
    const { pending } = value;
    const result: DashboardData = {
      report: saved?.value ?? null,
      connected: Boolean(token),
      telegram: value.bot?.username,
      pairingUrl: pending && pending.expires > Date.now()
        ? `https://t.me/${pending.username}?start=${pending.nonce}` : undefined,
    };
    if (token && (!saved || query.has("refresh") || Date.now() - Date.parse(saved.value.asOf) > 300000)) {
      try {
        result.report = await fetchReport(token, days);
        await saveReport(days, result.report, saved?.rev).catch(() => undefined);
      } catch {
        result.warning = "Vercel could not refresh this range. Check the access token and try again.";
      }
    }
    return json(result);
  } catch {
    return json({ error: "Analytics storage is unavailable. Try again shortly." }, 503);
  }
}

export async function POST(req: Request) {
  if (!sameOrigin(req) || !(await isAdmin())) return json({ error: "Please sign in again." }, 401);
  const data = await req.json().catch(() => null);
  const token = typeof data?.token === "string" ? data.token.trim() : "";
  if (token.length > 512) return json({ error: "Invalid token." }, 400);
  let error = "Could not save changes. Please try again.";
  try {
    switch (data?.action) {
      case "vercel": {
        error = "Check that your Vercel token can read Web Analytics for this project.";
        if (!token) return json({ error }, 400);
        await fetchReport(token, 1);
        const entry = await settings();
        entry.value.vercel = token;
        await saveSettings(entry);
        break;
      }
      case "pair":
        error = "Check your bot token and try again.";
        await startPairing(token || process.env.TELEGRAM_BOT_TOKEN?.trim() || "");
        break;
      case "confirm":
        error = "Use a dedicated bot without a webhook, then try again.";
        if (!(await confirmPairing())) {
          return json({ error: "Open the Telegram link and tap Start, then verify within ten minutes." }, 400);
        }
        break;
      case "disconnect": {
        const entry = await settings();
        delete entry.value.bot;
        delete entry.value.pending;
        await saveSettings(entry);
        break;
      }
      default:
        return json({ error: "Unknown action." }, 400);
    }
    return json({ ok: true });
  } catch {
    return json({ error }, 502);
  }
}
