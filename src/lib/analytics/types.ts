export const ranges = [1, 7, 30] as const;
export type RangeDays = typeof ranges[number];
export type Traffic = { visitors: number; pageviews: number };
export type Breakdown = Traffic & { label: string };
export type Report = Traffic & {
  asOf: string;
  trend: Breakdown[];
  pages: Breakdown[];
  countries: Breakdown[];
  devices: Breakdown[];
  sources: Breakdown[];
};
export type DashboardData = {
  report: Report | null;
  connected: boolean;
  telegram?: string;
  pairingUrl?: string;
  warning?: string;
};
