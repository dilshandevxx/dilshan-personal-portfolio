import "server-only";
import { createCipheriv, createDecipheriv, randomBytes } from "node:crypto";
import { sanityConfig } from "@/sanity/client";
import type { RangeDays, Report } from "./types";

type Bot = { token: string; username: string };
type Settings = {
  vercel?: string;
  bot?: Bot & { chatId: number };
  pending?: Bot & { nonce: string; expires: number };
  lastDelivery?: string;
};
type Entry<T> = { value: T; rev?: string };
type Document = { _rev: string; sealed: string };
const { projectId, dataset, apiVersion, token } = sanityConfig;
const api = `https://${projectId}.api.sanity.io/v${apiVersion}/data`;

function key() {
  const bytes = Buffer.from(process.env.ANALYTICS_ENCRYPTION_KEY?.trim() || "", "base64url");
  if (bytes.length !== 32) throw new Error("Missing analytics encryption key");
  return bytes;
}

// Sanity subpath IDs require authenticated access. Bind each encrypted value to its own ID.
export function seal(id: string, value: unknown) {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key(), iv);
  cipher.setAAD(Buffer.from(id));
  const body = Buffer.concat([cipher.update(JSON.stringify(value)), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), body]).toString("base64url");
}

async function read<T>(id: string): Promise<Entry<T> | null> {
  const query = encodeURIComponent(`*[_id == "${id}"][0]{_rev,sealed}`);
  const response = await fetch(`${api}/query/${dataset}?query=${query}`, {
    headers: { Authorization: "Bearer " + token }, cache: "no-store", signal: AbortSignal.timeout(8000),
  });
  if (!token || !response.ok) throw new Error("Cannot read analytics");
  const doc: Document | null = (await response.json()).result;
  if (!doc) return null;
  const bytes = Buffer.from(doc.sealed, "base64url");
  const cipher = createDecipheriv("aes-256-gcm", key(), bytes.subarray(0, 12));
  cipher.setAAD(Buffer.from(id));
  cipher.setAuthTag(bytes.subarray(12, 28));
  const json = Buffer.concat([cipher.update(bytes.subarray(28)), cipher.final()]).toString();
  return { value: JSON.parse(json) as T, rev: doc._rev };
}

async function save(id: string, value: unknown, rev?: string) {
  const data = { _id: id, _type: "privateAnalytics", sealed: seal(id, value) };
  const mutation = rev
    ? { patch: { id, ifRevisionID: rev, set: { sealed: data.sealed } } }
    : { create: data };
  const response = await fetch(`${api}/mutate/${dataset}?visibility=sync`, {
    method: "POST", headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify({ mutations: [mutation] }), signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error("Could not save analytics");
}

const settingsId = "private.portfolio-analytics";
const reportId = (days: RangeDays) => "private.portfolio-traffic-" + days;
export const settings = async (): Promise<Entry<Settings>> =>
  (await read<Settings>(settingsId)) ?? { value: {} };
export const saveSettings = (entry: Entry<Settings>) => save(settingsId, entry.value, entry.rev);
export const snapshot = (days: RangeDays) => read<Report>(reportId(days));
export const saveReport = (days: RangeDays, report: Report, rev?: string) =>
  save(reportId(days), report, rev);
export const accessToken = (settings: Settings) =>
  settings.vercel || process.env.PORTFOLIO_ANALYTICS_TOKEN?.trim();
