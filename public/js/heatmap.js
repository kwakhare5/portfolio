const CONTRIBUTIONS_URL = "https://github-contributions-api.jogruber.de/v4/kwakhare5?y=last";
const CACHE_KEY = "gh_contributions_v2";
const CACHE_TTL_MS = 15 * 60 * 1000;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const MAX_CONTRIBUTION_DAYS = 400;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const SVG_NS = "http://www.w3.org/2000/svg";

export function getComputedLevel(count) {
  if (count <= 0) return 0;
  if (count <= 3) return 1;
  if (count <= 9) return 2;
  if (count <= 19) return 3;
  return 4;
}

export function sanitizeContributionsResponse(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return null;
  }

  if (!Array.isArray(raw.contributions)) {
    return null;
  }

  const contributions = [];
  for (const item of raw.contributions.slice(-MAX_CONTRIBUTION_DAYS)) {
    if (!item || typeof item !== "object" || Array.isArray(item)) continue;
    if (typeof item.date !== "string" || !DATE_PATTERN.test(item.date)) continue;
    if (typeof item.count !== "number" || !Number.isFinite(item.count) || item.count < 0) continue;

    const count = Math.floor(item.count);
    contributions.push({
      date: item.date,
      count,
      level: getComputedLevel(count),
    });
  }

  if (contributions.length === 0) {
    return null;
  }

  const total = {};
  if (raw.total && typeof raw.total === "object" && !Array.isArray(raw.total)) {
    for (const [key, value] of Object.entries(raw.total)) {
      if (typeof value === "number" && Number.isFinite(value) && value >= 0) {
        total[key] = Math.floor(value);
      }
    }
  }

  return { total, contributions };
}

function buildCalendarModel(data) {
  const contributions = data.contributions;
  const currentYear = String(new Date().getFullYear());
  const totalCount =
    data.total?.lastYear ??
    data.total?.[currentYear] ??
    contributions.reduce((acc, curr) => acc + curr.count, 0);

  const weeks = [];
  let currentWeek = [];
  const firstDayIndex = new Date(contributions[0].date).getUTCDay();

  for (let i = 0; i < firstDayIndex; i++) {
    currentWeek.push({ date: "", count: 0, level: -1 });
  }

  for (const day of contributions) {
    currentWeek.push({ ...day, level: getComputedLevel(day.count) });
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }

  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push({ date: "", count: 0, level: -1 });
    }
    weeks.push(currentWeek);
  }

  const rawLabels = [];
  let lastMonth = -1;
  weeks.forEach((week, weekIdx) => {
    const validDay = week.find((d) => d.date !== "");
    if (!validDay) return;
    const month = new Date(validDay.date).getUTCMonth();
    if (month !== lastMonth) {
      rawLabels.push({ month: MONTHS[month], xPos: weekIdx * 13 });
      lastMonth = month;
    }
  });

  const monthLabels = rawLabels.filter((lbl, idx) => {
    if (idx === 0 && rawLabels.length > 1 && rawLabels[1].xPos - lbl.xPos < 26) {
      return false;
    }
    return true;
  });

  return { weeks, monthLabels, totalCount };
}

function formatDate(dateStr) {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

function readCachedContributions() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed.ts !== "number" || Date.now() - parsed.ts > CACHE_TTL_MS) {
      return null;
    }
    return sanitizeContributionsResponse(parsed.data);
  } catch {
    return null;
  }
}

function writeCachedContributions(data) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data }));
  } catch {
    // Ignore storage errors
  }
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function svgEl(tag, attrs) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [key, value] of Object.entries(attrs)) {
    node.setAttribute(key, String(value));
  }
  return node;
}

function buildReadoutController(readout) {
  const showDefault = () => {
    readout.replaceChildren(
      el("span", "hint-mobile", "tap a square"),
      el("span", "hint-desktop", "hover or tap a square for daily count"),
    );
  };

  const showDay = (day) => {
    const wrap = el("span", "text-fg");
    const num = el("span", "tabular-nums", String(day.count));
    const noun = day.count === 1 ? "contribution" : "contributions";
    wrap.append(num, document.createTextNode(` ${noun} on ${formatDate(day.date)}`));
    readout.replaceChildren(wrap);
  };

  showDefault();
  return { showDefault, showDay };
}

function renderHeatmapLegend() {
  const legend = el("div", "heatmap-legend");
  legend.appendChild(el("span", "", "Less"));
  for (let i = 0; i <= 4; i++) {
    legend.appendChild(el("div", `legend-box legend-l${i}`));
  }
  legend.appendChild(el("span", "", "More"));
  return legend;
}

function renderHeatmapSvg(weeks, monthLabels, viewWidth, readoutCtrl) {
  const svg = svgEl("svg", {
    viewBox: `0 0 ${viewWidth} 108`,
    role: "img",
    "aria-label": "GitHub contributions over the last year",
    class: "heatmap-svg",
  });

  for (const lbl of monthLabels) {
    const text = svgEl("text", { x: lbl.xPos, y: 10, class: "heatmap-month" });
    text.textContent = lbl.month;
    svg.appendChild(text);
  }

  weeks.forEach((week, wIdx) => {
    week.forEach((day, dIdx) => {
      if (day.level === -1) return;
      const rect = svgEl("rect", {
        x: wIdx * 13,
        y: dIdx * 13 + 18,
        width: 10,
        height: 10,
        rx: 2,
        ry: 2,
        tabindex: 0,
        "aria-label": `${day.count} contributions on ${formatDate(day.date)}`,
        class: `heatmap-cell hm-l${day.level}`,
      });
      rect.addEventListener("mouseenter", () => readoutCtrl.showDay(day));
      rect.addEventListener("mouseleave", readoutCtrl.showDefault);
      rect.addEventListener("focus", () => readoutCtrl.showDay(day));
      rect.addEventListener("blur", readoutCtrl.showDefault);
      rect.addEventListener("click", () => readoutCtrl.showDay(day));
      svg.appendChild(rect);
    });
  });

  return svg;
}

function renderCalendar(root, data) {
  const { weeks, monthLabels, totalCount } = buildCalendarModel(data);
  const summaryEl = root.querySelector("[data-heatmap-summary]");
  const mountEl = root.querySelector("[data-heatmap-mount]");
  if (!mountEl) return;

  if (summaryEl) {
    const countSpan = el("span", "text-fg tabular-nums", totalCount.toLocaleString());
    summaryEl.replaceChildren(countSpan, document.createTextNode(" contributions in the last year"));
  }

  const viewWidth = Math.max(weeks.length * 13 + 12, 701);
  const readout = el("div", "heatmap-readout");
  const readoutCtrl = buildReadoutController(readout);

  const fade = el("div", "heatmap-fade");
  fade.setAttribute("aria-hidden", "true");

  const scroller = el("div", "heatmap-scroll scrollbar-none");
  const svgWrap = el("div", "heatmap-svg-wrap");
  svgWrap.appendChild(renderHeatmapSvg(weeks, monthLabels, viewWidth, readoutCtrl));
  scroller.appendChild(svgWrap);

  const scrollBox = el("div", "heatmap-scroll-box");
  scrollBox.append(fade, scroller);

  const footer = el("div", "heatmap-footer");
  footer.append(readout, renderHeatmapLegend());

  const body = el("div", "heatmap-body");
  body.append(scrollBox, footer);

  mountEl.replaceChildren(body);
  scroller.scrollTo({ left: scroller.scrollWidth, behavior: "smooth" });
}

function renderUnavailable(root) {
  const summaryEl = root.querySelector("[data-heatmap-summary]");
  const mountEl = root.querySelector("[data-heatmap-mount]");
  if (summaryEl) {
    summaryEl.textContent = "GitHub contributions";
  }
  if (mountEl) {
    const fallback = document.createElement("div");
    fallback.className = "heatmap-empty";
    fallback.textContent = "GitHub activity is unavailable right now.";
    mountEl.replaceChildren(fallback);
  }
}

async function initHeatmap() {
  const root = document.querySelector("[data-github-heatmap]");
  if (!root) return;

  const cached = readCachedContributions();
  if (cached) {
    renderCalendar(root, cached);
    return;
  }

  try {
    const res = await fetch(CONTRIBUTIONS_URL, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    const sanitized = sanitizeContributionsResponse(json);
    if (!sanitized) throw new Error("Invalid payload");
    writeCachedContributions(sanitized);
    renderCalendar(root, sanitized);
  } catch {
    renderUnavailable(root);
  }
}

if (typeof document !== "undefined") {
  initHeatmap();
}
