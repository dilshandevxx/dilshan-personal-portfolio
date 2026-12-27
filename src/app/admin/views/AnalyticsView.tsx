"use client";

import { useEffect, useState } from "react";
import { RefreshCw, Send } from "lucide-react";
import { portfolioProjects, siteConfig } from "@/data/content";
import { ranges, type Breakdown, type DashboardData, type RangeDays, type Report } from "@/lib/analytics/types";
import s from "./AnalyticsView.module.css";

const endpoint = "/api/admin/analytics";
const date = (value: string) => new Date(value).toLocaleDateString("en-GB", {
  timeZone: "UTC", month: "short", day: "numeric",
});
const regions = new Intl.DisplayNames(["en"], { type: "region" });
const count = (n: number, name: string) => `${n} ${name}${n === 1 ? "" : "s"}`;

function pageName(path: string) {
  const slug = path.split("/").filter(Boolean).at(-1);
  if (path === "/") return "Home";
  if (path.includes("/projects/")) return portfolioProjects.find(p => p.slug === slug)?.title ?? path;
  return siteConfig.blogPosts.find(p => p.slug === slug)?.title ?? path;
}

function Ranking({ title, rows, format = v => v }: {
  title: string; rows: Breakdown[]; format?: (value: string) => string;
}) {
  return (
    <section className={s.panel}>
      <div className={s.row}><h2>{title}</h2><span>Views</span></div>
      {rows.length === 0 && <p className={s.empty}>No views in this period.</p>}
      {rows.slice(0, 5).map(row => (
        <div className={s.rank} key={row.label} title={row.label}>
          <div style={{ width: (100 * row.pageviews / (rows[0].pageviews || 1)) + "%" }} />
          <span>{format(row.label)}</span><strong>{row.pageviews.toLocaleString()}</strong>
        </div>
      ))}
    </section>
  );
}

function Chart({ report }: { report: Report }) {
  const [index, setIndex] = useState<number | null>(null);
  const { trend } = report;
  const max = Math.max(1, ...trend.map(day => day.pageviews));
  const y = (n: number) => 96 - 91 * n / max;
  const x = (i: number) => 100 * i / (trend.length - 1);
  const points = (key: "pageviews" | "visitors") => trend.map((day, i) =>
    x(i) + "," + y(day[key])).join(" ");
  const selected = index === null ? undefined : trend[index];
  return (
    <section className={s.panel}>
      <div className={s.stats}>
        <div><span>Visitors</span><strong>{report.visitors.toLocaleString()}</strong></div>
        <div><span>Page views</span><strong>{report.pageviews.toLocaleString()}</strong></div>
        <div><span>Views per visitor</span><strong>{report.visitors ? (report.pageviews / report.visitors).toFixed(1) : "—"}</strong></div>
      </div>
      {trend.length > 1 && <>
        <div className={s.legend}>
          <span>Page views</span><span>Visitors</span>
          {selected && <strong>{date(selected.label)} · {count(selected.pageviews, "view")} · {count(selected.visitors, "visitor")}</strong>}
        </div>
        <div className={s.chart} onMouseLeave={() => setIndex(null)}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#99c7ff" stopOpacity=".26" /><stop offset="1" stopColor="#99c7ff" stopOpacity=".01" />
            </linearGradient></defs>
            <polygon points={`0,96 ${points("pageviews")} 100,96`} fill="url(#area)" />
            <polyline points={points("pageviews")} stroke="#98c7fb" />
            <polyline points={points("visitors")} stroke="#87d5b7" />
            {selected && index !== null && <line x1={x(index)} x2={x(index)} y1="0" y2="100" stroke="#737e88" />}
          </svg>
          {trend.map((day, i) => (
            <button key={day.label} type="button"
              aria-label={`${date(day.label)}, ${count(day.visitors, "visitor")}, ${count(day.pageviews, "view")}`}
              style={{ left: x(i) + "%", width: 100 / (trend.length - 1) + "%" }}
              onMouseEnter={() => setIndex(i)} onFocus={() => setIndex(i)}
              onClick={() => setIndex(i)} onBlur={() => setIndex(null)} />
          ))}
        </div>
        <div className={s.row}>
          {[0, Math.floor(trend.length / 2), trend.length - 1].map(i => <span key={i}>{date(trend[i].label)}</span>)}
        </div>
      </>}
    </section>
  );
}

function Reports({ report }: { report: Report }) {
  return <>
    <Chart key={report.asOf} report={report} />
    <div className={s.grid}>
      <Ranking title="Top pages" rows={report.pages} format={pageName} />
      <Ranking title="Referrers" rows={report.sources} />
      <Ranking title="Projects" rows={report.pages.filter(r => /\/projects\/.+/.test(r.label))} format={pageName} />
      <Ranking title="Articles & notes" rows={report.pages.filter(r => /\/(blog|notes)\/.+/.test(r.label))} format={pageName} />
      <Ranking title="Countries" rows={report.countries} format={code => /^[a-z]{2}$/i.test(code) ? regions.of(code) || code : code} />
      <Ranking title="Devices" rows={report.devices} format={label => label.charAt(0).toUpperCase() + label.slice(1)} />
    </div>
  </>;
}

function Connections({ data, reload }: { data: DashboardData; reload: () => void }) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  async function update(action: string, token?: string) {
    setPending(true);
    setError("");
    try {
      const response = await fetch(endpoint, {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action, token }),
      });
      if (!response.ok) setError((await response.json()).error);
      else reload();
    } catch { setError("Unable to connect. Please try again."); }
    finally { setPending(false); }
  }
  function tokenForm(action: string, label: string) {
    return <form className={s.form} onSubmit={event => {
      event.preventDefault();
      const value = new FormData(event.currentTarget).get("token");
      event.currentTarget.reset();
      void update(action, String(value));
    }}>
      <input type="password" name="token" autoComplete="off" placeholder={label} aria-label={label} required maxLength={512} />
      <button type="submit" disabled={pending}>Connect</button>
    </form>;
  }
  return <section className={s.setup}>
    <details>
      <summary>Vercel Analytics · {data.connected ? "Connected" : "Connect live updates"}</summary>
      <p>Create a <a href="https://vercel.com/account/tokens" target="_blank" rel="noreferrer">Vercel token</a> for the team that owns dilshan-personal-portfolio. Paste it here to refresh traffic automatically.</p>
      {tokenForm("vercel", "Vercel access token")}
    </details>
    <details>
      <summary><Send size={15} /> Weekly Telegram report · {data.telegram ? (data.connected ? "Enabled" : "Waiting for Vercel") : "Set up"}</summary>
      <p>Every Monday morning in Colombo, get a summary of the previous seven complete UTC days. Live Vercel access is required.</p>
      {data.telegram ? <>
        <p>Paired with @{data.telegram} in your private chat.</p>
        <button disabled={pending} onClick={() => update("disconnect")}>Disconnect Telegram</button>
      </> : data.pairingUrl ? <>
        <p><a href={data.pairingUrl} target="_blank" rel="noreferrer">Open Telegram</a>, tap Start, then verify your private chat within ten minutes.</p>
        <div className={s.controls}>
          <button disabled={pending} onClick={() => update("confirm")}>Verify chat</button>
          <button disabled={pending} onClick={() => update("disconnect")}>Start over</button>
        </div>
      </> : <>
        <p>Create a dedicated bot with <a href="https://t.me/BotFather" target="_blank" rel="noreferrer">@BotFather</a> using /newbot. Enter its token here to receive a private pairing link.</p>
        {tokenForm("pair", "Telegram bot token")}
      </>}
    </details>
    {error && <p role="alert">{error}</p>}
  </section>;
}

export function AnalyticsView() {
  const [days, setDays] = useState<RangeDays>(7);
  const [revision, setRevision] = useState(0);
  const [result, setResult] = useState<{ days: number; revision: number; data?: DashboardData; error?: string }>();
  useEffect(() => {
    const controller = new AbortController();
    fetch(endpoint + "?days=" + days + (revision ? "&refresh=1" : ""), { cache: "no-store", signal: controller.signal })
      .then(async response => {
        const body = await response.json();
        if (controller.signal.aborted) return;
        if (response.ok) setResult({ days, revision, data: body });
        else setResult({ days, revision, error: body.error });
      })
      .catch(() => {
        if (!controller.signal.aborted) setResult({ days, revision, error: "Unable to load analytics. Please try again." });
      });
    return () => controller.abort();
  }, [days, revision]);
  const loading = result?.days !== days || result.revision !== revision;
  const data = result?.days === days ? result.data : undefined;
  const reload = () => setRevision(n => n + 1);
  const report = data?.report;
  return <div className={s.root}>
    <div className={s.row}>
      <div>
        <h1>Website traffic</h1>
        <p>{report ? (data.connected && !data.warning ? "Updated " : "Saved snapshot · ") +
          new Date(report.asOf).toLocaleString("en-GB", { timeZone: "UTC", dateStyle: "medium", timeStyle: "short" }) + " UTC" : "Vercel Web Analytics"}</p>
      </div>
      <div className={s.controls}>
        {ranges.map(value => <button type="button" key={value} aria-pressed={value === days}
          onClick={() => setDays(value)}>{value === 1 ? "Today" : value + " days"}</button>)}
        <button type="button" aria-label="Refresh traffic" title="Refresh traffic" disabled={loading} onClick={reload}><RefreshCw size={15} /></button>
      </div>
    </div>
    {loading && <p role="status">Loading traffic…</p>}
    {!loading && result?.error && <p role="alert">{result.error}</p>}
    {data?.warning && <p role="alert">{data.warning}</p>}
    {data && <Connections data={data} reload={reload} />}
    {report && <Reports report={report} />}
  </div>;
}
