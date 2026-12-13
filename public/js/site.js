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
    const label = dark ? "Switch to light mode" : "Switch to dark mode";
    toggle.setAttribute("aria-label", label);
    toggle.setAttribute("title", label);
  }

  const meta = document.querySelector('meta[name="theme-color"]:not([media])');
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
  const timeEl = document.querySelector("[data-pune-time]");
  if (!timeEl) return;

  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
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
      timeEl.setAttribute("aria-label", `Local time in Pune: ${now}`);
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
      if (live) live.textContent = `Copied ${email}`;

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

initThemeToggle();
initLocalClock();
initCopyEmail();
initFooterYear();
