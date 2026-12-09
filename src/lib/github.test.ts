import { describe, it, expect } from "vitest";
import { getComputedLevel, sanitizeContributionsResponse } from "./github";

describe("getComputedLevel", () => {
  it("assigns distinct intensity tiers without collapsing high commit days under an outlier", () => {
    expect(getComputedLevel(0)).toBe(0);
    expect(getComputedLevel(2)).toBe(1);
    expect(getComputedLevel(7)).toBe(2);
    expect(getComputedLevel(14)).toBe(3);
    expect(getComputedLevel(32)).toBe(4);
    expect(getComputedLevel(122)).toBe(4);
  });
});

describe("sanitizeContributionsResponse", () => {
  it("keeps valid dates, totals, and recomputed levels while stripping unexpected fields", () => {
    const sanitized = sanitizeContributionsResponse({
      total: { lastYear: 12.8, bad: "x", negative: -1 },
      extra: "ignore",
      contributions: [
        { date: "2026-12-09", count: 5, level: 99, evil: "<script>" },
        { date: "not-a-date", count: 2, level: 1 },
        { date: "2026-12-10", count: -3, level: 1 },
      ],
    });

    expect(sanitized).toEqual({
      total: { lastYear: 12 },
      contributions: [{ date: "2026-12-09", count: 5, level: 2 }],
    });
  });

  it("caps oversized arrays to 400 days and rejects malformed payloads", () => {
    expect(sanitizeContributionsResponse(null)).toBeNull();
    expect(sanitizeContributionsResponse({ contributions: [] })).toBeNull();

    const manyDays = Array.from({ length: 450 }, (_, idx) => ({
      date: `2026-01-${String((idx % 28) + 1).padStart(2, "0")}`,
      count: 1,
      level: 1,
    }));

    const sanitized = sanitizeContributionsResponse({ total: {}, contributions: manyDays });
    expect(sanitized?.contributions).toHaveLength(400);
  });
});
