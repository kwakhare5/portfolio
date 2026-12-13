import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { getComputedLevel, sanitizeContributionsResponse } from "../public/js/heatmap.js";

describe("getComputedLevel", () => {
  it("assigns distinct intensity tiers without collapsing high commit days under an outlier", () => {
    assert.equal(getComputedLevel(0), 0);
    assert.equal(getComputedLevel(2), 1);
    assert.equal(getComputedLevel(7), 2);
    assert.equal(getComputedLevel(14), 3);
    assert.equal(getComputedLevel(32), 4);
    assert.equal(getComputedLevel(122), 4);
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

    assert.deepEqual(sanitized, {
      total: { lastYear: 12 },
      contributions: [{ date: "2026-12-09", count: 5, level: 2 }],
    });
  });

  it("caps oversized arrays to 400 days and rejects malformed payloads", () => {
    assert.equal(sanitizeContributionsResponse(null), null);
    assert.equal(sanitizeContributionsResponse({ contributions: [] }), null);

    const manyDays = Array.from({ length: 450 }, (_, idx) => ({
      date: `2026-01-${String((idx % 28) + 1).padStart(2, "0")}`,
      count: 1,
      level: 1,
    }));

    const sanitized = sanitizeContributionsResponse({ total: {}, contributions: manyDays });
    assert.equal(sanitized?.contributions.length, 400);
  });
});
