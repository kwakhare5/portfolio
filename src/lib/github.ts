export interface ContributionDay {
  readonly date: string;
  readonly count: number;
  readonly level: number;
}

export interface ContributionsData {
  readonly total: Readonly<Record<string, number | undefined>>;
  readonly contributions: readonly ContributionDay[];
}

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const MAX_CONTRIBUTION_DAYS = 400;
const CONTRIBUTIONS_URL = "https://github-contributions-api.jogruber.de/v4/kwakhare5?y=last";

export function getComputedLevel(count: number): number {
  if (count <= 0) return 0;
  if (count <= 3) return 1;
  if (count <= 9) return 2;
  if (count <= 19) return 3;
  return 4;
}

export function sanitizeContributionsResponse(raw: unknown): ContributionsData | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return null;
  }

  const record = raw as Record<string, unknown>;
  if (!Array.isArray(record.contributions)) {
    return null;
  }

  const contributions: ContributionDay[] = [];
  for (const item of record.contributions.slice(-MAX_CONTRIBUTION_DAYS)) {
    if (!item || typeof item !== "object" || Array.isArray(item)) continue;
    const entry = item as Record<string, unknown>;
    if (typeof entry.date !== "string" || !DATE_PATTERN.test(entry.date)) continue;
    if (typeof entry.count !== "number" || !Number.isFinite(entry.count) || entry.count < 0) continue;

    const count = Math.floor(entry.count);
    contributions.push({
      date: entry.date,
      count,
      level: getComputedLevel(count),
    });
  }

  if (contributions.length === 0) {
    return null;
  }

  const total: Record<string, number> = {};
  if (record.total && typeof record.total === "object" && !Array.isArray(record.total)) {
    for (const [key, value] of Object.entries(record.total as Record<string, unknown>)) {
      if (typeof value === "number" && Number.isFinite(value) && value >= 0) {
        total[key] = Math.floor(value);
      }
    }
  }

  return { total, contributions };
}

export async function fetchContributions(timeoutMs = 5000): Promise<ContributionsData | null> {
  const res = await fetch(CONTRIBUTIONS_URL, {
    headers: { "User-Agent": "Portfolio-App/1.0" },
    next: { revalidate: 3600 },
    signal: AbortSignal.timeout(timeoutMs),
  });

  if (!res.ok) {
    throw new Error(`GitHub contributions API responded with ${res.status}`);
  }

  const json: unknown = await res.json();
  return sanitizeContributionsResponse(json);
}
