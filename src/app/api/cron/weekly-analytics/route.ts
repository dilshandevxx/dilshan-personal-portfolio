import { timingSafeEqual } from "node:crypto";
import { sendWeeklyReport } from "@/lib/analytics/telegram";

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET?.trim();
  const expected = Buffer.from("Bearer " + secret);
  const received = Buffer.from(req.headers.get("authorization") ?? "");
  if (!secret || expected.length !== received.length || !timingSafeEqual(expected, received)) {
    return new Response(null, { status: 401 });
  }
  try {
    return Response.json({ status: await sendWeeklyReport() }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ error: "Weekly analytics unavailable" }, { status: 502 });
  }
}
