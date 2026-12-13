function readPhotos(dialog, triggers) {
  const raw = dialog.getAttribute("data-photos");
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed.map((item) => ({
          url: String(item.url || ""),
          caption: String(item.caption || ""),
        }));
      }
    } catch {
      // Fall back to DOM triggers
    }
  }

  return triggers.map((btn) => ({
    url: btn.getAttribute("data-full-src") || "",
    caption: btn.getAttribute("data-caption") || "",
  }));
}

function initLightbox() {
  const dialog = document.querySelector("[data-lightbox]");
  const triggers = Array.from(document.querySelectorAll("[data-photo-trigger]"));
  if (!dialog || triggers.length === 0) return;

  const photos = readPhotos(dialog, triggers);
  const imgEl = dialog.querySelector("[data-lightbox-img]");
  const mediaEl = dialog.querySelector("[data-lightbox-media]");
  const counterEl = dialog.querySelector("[data-lightbox-counter]");
  const captionEl = dialog.querySelector("[data-lightbox-caption]");
  const closeBtn = dialog.querySelector("[data-lightbox-close]");
  const prevBtn = dialog.querySelector("[data-lightbox-prev]");
  const nextBtn = dialog.querySelector("[data-lightbox-next]");

  if (!imgEl || !mediaEl || !counterEl || !captionEl || !closeBtn || !prevBtn || !nextBtn) return;

  let activeIndex = null;
  let previouslyFocused = null;

  const renderIndex = (idx) => {
    const photo = photos[idx];
    if (!photo) return;
    activeIndex = idx;

    // Retrigger reveal animation on image switch
    mediaEl.classList.remove("lightbox-media");
    void mediaEl.offsetWidth;
    mediaEl.classList.add("lightbox-media");

    imgEl.src = photo.url;
    imgEl.alt = photo.caption || `Photo ${idx + 1}`;
    counterEl.textContent = `${idx + 1} / ${photos.length}`;

    if (photo.caption) {
      captionEl.textContent = photo.caption;
      captionEl.hidden = false;
    } else {
      captionEl.textContent = "";
      captionEl.hidden = true;
    }
  };

  const openAt = (idx) => {
    previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    renderIndex(idx);
    dialog.hidden = false;
    document.body.classList.add("lightbox-open");
    closeBtn.focus();
  };

  const close = () => {
    if (activeIndex === null) return;
    activeIndex = null;
    dialog.hidden = true;
    document.body.classList.remove("lightbox-open");
    imgEl.removeAttribute("src");
    previouslyFocused?.focus();
    previouslyFocused = null;
  };

  const showPrev = () => {
    if (activeIndex === null) return;
    renderIndex(activeIndex === 0 ? photos.length - 1 : activeIndex - 1);
  };

  const showNext = () => {
    if (activeIndex === null) return;
    renderIndex(activeIndex === photos.length - 1 ? 0 : activeIndex + 1);
  };

  triggers.forEach((btn, fallbackIdx) => {
    btn.addEventListener("click", () => {
      const idx = Number.parseInt(btn.getAttribute("data-photo-index") || "", 10);
      openAt(Number.isFinite(idx) ? idx : fallbackIdx);
    });
  });

  dialog.addEventListener("click", close);
  mediaEl.addEventListener("click", (e) => e.stopPropagation());
  dialog.querySelector(".lightbox-arrows")?.addEventListener("click", (e) => e.stopPropagation());
  closeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    close();
  });
  prevBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    showPrev();
  });
  nextBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    showNext();
  });

  window.addEventListener("keydown", (e) => {
    if (activeIndex === null) return;

    if (e.key === "Escape") {
      close();
    } else if (e.key === "ArrowLeft") {
      showPrev();
    } else if (e.key === "ArrowRight") {
      showNext();
    } else if (e.key === "Tab") {
      const focusables = [closeBtn, prevBtn, nextBtn];
      const currentIdx = focusables.indexOf(document.activeElement);
      e.preventDefault();
      if (e.shiftKey) {
        const nextIdx = currentIdx <= 0 ? focusables.length - 1 : currentIdx - 1;
        focusables[nextIdx].focus();
      } else {
        const nextIdx = currentIdx === -1 || currentIdx >= focusables.length - 1 ? 0 : currentIdx + 1;
        focusables[nextIdx].focus();
      }
    }
  });
}

initLightbox();
