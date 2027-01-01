const ROOT = document.documentElement;
const THEME_META_COLORS = {
  light: "#fdfdfc",
  dark: "#171717",
};

function getSystemDark() {
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function getStoredTheme() {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
}

function isDarkActive() {
  return ROOT.classList.contains("dark");
}

function syncThemeUi() {
  const dark = isDarkActive();
  const toggle = document.querySelector("[data-theme-toggle]");
  if (toggle) {
    const label = dark ? "switch to light mode" : "switch to dark mode";
    toggle.setAttribute("aria-label", label);
    toggle.setAttribute("title", label);
  }

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", dark ? THEME_META_COLORS.dark : THEME_META_COLORS.light);
  }
}

function setTheme(nextTheme) {
  const dark = nextTheme === "dark" || (nextTheme === "system" && getSystemDark());
  ROOT.classList.toggle("dark", dark);
  try {
    localStorage.setItem("theme", nextTheme);
  } catch {
    // Ignore storage errors in restricted contexts
  }
  syncThemeUi();
}

function initThemeToggle() {
  syncThemeUi();

  const toggle = document.querySelector("[data-theme-toggle]");
  if (toggle) {
    toggle.addEventListener("click", () => {
      setTheme(isDarkActive() ? "light" : "dark");
    });
  }

  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  mq.addEventListener("change", () => {
    const stored = getStoredTheme();
    if (!stored || stored === "system") {
      ROOT.classList.toggle("dark", mq.matches);
      syncThemeUi();
    }
  });
}

function initLocalClock() {
  const timeEl = document.querySelector("[data-clock-time]");
  if (!timeEl) return;

  const city = timeEl.getAttribute("data-clock-city") || "Pune";
  const timeZone = timeEl.getAttribute("data-clock-tz") || "Asia/Kolkata";

  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  let last = "";
  const update = () => {
    const now = formatter.format(new Date());
    if (now !== last) {
      last = now;
      timeEl.textContent = now;
      timeEl.setAttribute("aria-label", `local time in ${city}: ${now}`);
    }
  };

  update();
  window.setInterval(update, 15000);
}

function initCopyEmail() {
  const btn = document.querySelector("[data-copy-email]");
  if (!btn) return;

  const email = btn.getAttribute("data-copy-email") || "";
  const live = btn.querySelector("[data-copy-live]");
  let timerId = null;

  btn.addEventListener("click", async () => {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      btn.setAttribute("data-copied", "true");
      if (live) live.textContent = `copied ${email}`;

      if (timerId !== null) window.clearTimeout(timerId);
      timerId = window.setTimeout(() => {
        btn.removeAttribute("data-copied");
        if (live) live.textContent = "";
        timerId = null;
      }, 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}

function initFooterYear() {
  const yearEl = document.querySelector("[data-footer-year]");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function initYearCountdown() {
  const els = document.querySelectorAll("[data-year-countdown]");
  if (els.length === 0) return;

  const now = new Date();
  for (const el of els) {
    const year = Number(el.getAttribute("data-year-countdown"));
    if (!Number.isInteger(year)) continue;
    const end = new Date(year, 11, 31, 23, 59, 59);
    const diffDays = Math.max(0, Math.ceil((end.getTime() - now.getTime()) / 86400000));
    el.textContent = diffDays === 1 ? `1 day left in ${year}` : `${diffDays} days left in ${year}`;
  }
}

function initKeyboardNav() {
  const routes = {
    h: "/",
    w: "/writing",
    p: "/places",
    m: "/me",
  };

  let armed = false;
  let timerId = null;

  document.addEventListener("keydown", (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const tag = event.target?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || event.target?.isContentEditable) return;
    if (document.body.classList.contains("lightbox-open")) return;

    const key = event.key.toLowerCase();
    if (armed && routes[key]) {
      window.location.href = routes[key];
      armed = false;
      if (timerId !== null) window.clearTimeout(timerId);
      return;
    }

    if (key === "g") {
      armed = true;
      if (timerId !== null) window.clearTimeout(timerId);
      timerId = window.setTimeout(() => {
        armed = false;
        timerId = null;
      }, 1000);
    } else {
      armed = false;
    }
  });
}

initThemeToggle();
initLocalClock();
initCopyEmail();
initFooterYear();
initYearCountdown();
initKeyboardNav();
