"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  getComputedLevel,
  sanitizeContributionsResponse,
  type ContributionDay,
  type ContributionsData,
} from "@/lib/github";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const LEVEL_COLORS = [
  "fill-muted dark:fill-muted/50",
  "fill-emerald-500/20 dark:fill-emerald-400/20",
  "fill-emerald-500/40 dark:fill-emerald-400/40",
  "fill-emerald-500/65 dark:fill-emerald-400/65",
  "fill-emerald-500/85 dark:fill-emerald-400/85",
] as const;

export function GitHubCalendar({
  initialData = null,
}: {
  readonly initialData?: ContributionsData | null;
}) {
  const [data, setData] = useState<ContributionsData | null>(initialData);
  const [loading, setLoading] = useState(initialData === null);
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!loading && scrollRef.current) {
      scrollRef.current.scrollTo({ left: scrollRef.current.scrollWidth, behavior: "smooth" });
    }
  }, [loading]);

  useEffect(() => {
    if (initialData !== null) return;
    let mounted = true;

    fetch("/api/contributions")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch contributions");
        return res.json() as Promise<unknown>;
      })
      .then((json) => {
        const sanitized = sanitizeContributionsResponse(json);
        if (mounted && sanitized) {
          setData(sanitized);
        }
      })
      .catch(() => {
        // Fallback handled gracefully by empty state
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [initialData]);

  const { weeks, monthLabels, totalCount } = useMemo(() => {
    if (!data?.contributions?.length) {
      return { weeks: [], monthLabels: [], totalCount: 0 };
    }

    const contributions = data.contributions;
    const currentYear = new Date().getFullYear().toString();
    const total =
      data.total?.lastYear ??
      data.total?.[currentYear] ??
      contributions.reduce((acc, curr) => acc + curr.count, 0);

    const weekColumns: ContributionDay[][] = [];
    let currentWeek: ContributionDay[] = [];

    const firstDayIndex = new Date(contributions[0].date).getUTCDay();
    for (let i = 0; i < firstDayIndex; i++) {
      currentWeek.push({ date: "", count: 0, level: -1 });
    }

    for (const day of contributions) {
      currentWeek.push({ ...day, level: getComputedLevel(day.count) });
      if (currentWeek.length === 7) {
        weekColumns.push(currentWeek);
        currentWeek = [];
      }
    }

    if (currentWeek.length > 0) {
      while (currentWeek.length < 7) {
        currentWeek.push({ date: "", count: 0, level: -1 });
      }
      weekColumns.push(currentWeek);
    }

    const rawLabels: { month: string; xPos: number }[] = [];
    let lastMonth = -1;

    weekColumns.forEach((week, weekIdx) => {
      const validDay = week.find((d) => d.date !== "");
      if (!validDay) return;
      const month = new Date(validDay.date).getUTCMonth();
      if (month !== lastMonth) {
        rawLabels.push({ month: MONTHS[month], xPos: weekIdx * 13 });
        lastMonth = month;
      }
    });

    const labels = rawLabels.filter((lbl, idx) => {
      if (idx === 0 && rawLabels.length > 1 && rawLabels[1].xPos - lbl.xPos < 26) {
        return false;
      }
      return true;
    });

    return { weeks: weekColumns, monthLabels: labels, totalCount: total };
  }, [data]);

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "";
    return new Date(dateStr).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    });
  };

  const viewWidth = Math.max(weeks.length * 13 + 12, 701);

  return (
    <div className="w-full flex flex-col gap-3">
      <div className="text-sm sm:text-base leading-[1.6] font-[450] text-muted-foreground flex items-center justify-between gap-x-4 gap-y-1 flex-wrap">
        <span>
          {loading ? (
            <span className="animate-pulse">loading GitHub activity...</span>
          ) : (
            <span>
              <span className="text-foreground tabular-nums">{totalCount.toLocaleString()}</span> contributions in the last year
            </span>
          )}
        </span>

        <a
          href="https://github.com/kwakhare5"
          target="_blank"
          rel="noopener noreferrer"
          className="link-rule focus-ring font-medium text-[#0a0a0a] dark:text-foreground"
        >
          @kwakhare5
        </a>
      </div>

      {loading ? (
        <div className="min-h-[120px] w-full flex items-center justify-center text-sm sm:text-base leading-[1.6] text-muted-foreground animate-pulse">
          fetching GitHub activity...
        </div>
      ) : weeks.length > 0 ? (
        <div className="w-full flex flex-col gap-2 select-none">
          <div className="relative w-full">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-background to-transparent sm:hidden z-10"
            />
            <div ref={scrollRef} className="w-full overflow-x-auto pb-1 -mb-1 scrollbar-none">
              <div className="min-w-[701px] sm:min-w-0 w-full">
                <svg
                  viewBox={`0 0 ${viewWidth} 108`}
                  role="img"
                  aria-label="GitHub contributions over the last year"
                  className="w-full h-auto overflow-visible"
                >
                  {monthLabels.map((lbl, i) => (
                    <text
                      key={i}
                      x={lbl.xPos}
                      y={10}
                      className="fill-muted-foreground font-mono text-xs leading-4"
                    >
                      {lbl.month}
                    </text>
                  ))}

                  {weeks.map((week, wIdx) =>
                    week.map((day, dIdx) => {
                      if (day.level === -1) return null;
                      return (
                        <rect
                          key={`${wIdx}-${dIdx}`}
                          x={wIdx * 13}
                          y={dIdx * 13 + 18}
                          width={10}
                          height={10}
                          rx={2}
                          ry={2}
                          onMouseEnter={() => setHoveredDay(day)}
                          onMouseLeave={() => setHoveredDay(null)}
                          onClick={() => setHoveredDay(day)}
                          className={`cursor-pointer transition-[stroke] duration-100 ease-out hover:stroke-foreground/50 ${LEVEL_COLORS[day.level] ?? LEVEL_COLORS[0]}`}
                        />
                      );
                    })
                  )}
                </svg>
              </div>
            </div>
          </div>

          <div className="text-xs leading-4 text-muted-foreground flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="min-h-[16px]">
              {hoveredDay ? (
                <span className="text-foreground">
                  <span className="tabular-nums">{hoveredDay.count}</span> contribution
                  {hoveredDay.count === 1 ? "" : "s"} on {formatDate(hoveredDay.date)}
                </span>
              ) : (
                <>
                  <span className="sm:hidden">tap a square</span>
                  <span className="hidden sm:inline">hover or tap a square for daily count</span>
                </>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <span>Less</span>
              <div className="size-[9px] rounded-[2px] bg-muted dark:bg-muted/50" />
              <div className="size-[9px] rounded-[2px] bg-emerald-500/20 dark:bg-emerald-400/20" />
              <div className="size-[9px] rounded-[2px] bg-emerald-500/40 dark:bg-emerald-400/40" />
              <div className="size-[9px] rounded-[2px] bg-emerald-500/65 dark:bg-emerald-400/65" />
              <div className="size-[9px] rounded-[2px] bg-emerald-500/85 dark:bg-emerald-400/85" />
              <span>More</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="h-[100px] w-full flex items-center justify-center text-sm sm:text-base leading-[1.6] text-muted-foreground">
          GitHub activity is unavailable right now.
        </div>
      )}
    </div>
  );
}
