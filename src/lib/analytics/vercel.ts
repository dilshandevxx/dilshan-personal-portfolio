import "server-only";
import type { Breakdown, RangeDays, Report } from "./types";

const projectId = "prj_kD1Vp1AHUCkXO8Cs18ETVXVEwWn4";
const teamId = "team_U9zaknjVZL1IYjvMm0ApaTtt";
const dimensions = ["day", "requestPath", "country", "deviceType", "referrerHostname"] as const;
type Dimension = typeof dimensions[number];
type RawRow = Record<string, unknown>;
type Groups = Record<Dimension, RawRow[]>;

function counts(value: unknown) {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 0) {
    throw new Error("Invalid analytics response");
  }
  return value;
}

function rows(data: RawRow[], key: string): Breakdown[] {
  return data.map(row => ({
    label: String(row[key] || (key === "referrerHostname" ? "Direct" : "Unknown")),
    pageviews: counts(row.pageviews),
    visitors: counts(row.visitors),
  }));
}

export function summarize(data: Groups, asOf: string, days: RangeDays): Report {
  const trend = rows(data.day, "timestamp").sort((a, b) => a.label.localeCompare(b.label));
  const latest = new Date(asOf);
  for (let i = 0; i < days; i++) {
    const date = new Date(latest.getTime() - (days - 1 - i) * 86400000).toISOString().slice(0, 10);
    if (trend[i]?.label.slice(0, 10) !== date || trend.length !== days) {
      throw new Error("Incomplete analytics range");
    }
  }
  const rank = (key: Exclude<Dimension, "day">) =>
    rows(data[key], key).sort((a, b) => b.pageviews - a.pageviews);
  return {
    asOf, trend,
    visitors: trend.reduce((sum, row) => sum + row.visitors, 0),
    pageviews: trend.reduce((sum, row) => sum + row.pageviews, 0),
    pages: rank("requestPath"),
    countries: rank("country"),
    devices: rank("deviceType"),
    sources: rank("referrerHostname"),
  };
}

export async function fetchReport(token: string, days: RangeDays, end = new Date()) {
  const since = new Date(end.getTime() - (days - 1) * 86400000).toISOString().slice(0, 10);
  const until = end.toISOString();
  const groups = {} as Groups;
  await Promise.all(dimensions.map(async by => {
    const query = new URLSearchParams({
      projectId, teamId, since, until, by, limit: by === "requestPath" ? "100" : "30",
    });
    const response = await fetch("https://api.vercel.com/v1/query/web-analytics/visits/aggregate?" + query, {
      headers: { Authorization: "Bearer " + token },
      cache: "no-store", redirect: "error", signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) throw new Error("Vercel analytics unavailable");
    groups[by] = (await response.json()).data;
  }));
  return summarize(groups, until, days);
}
