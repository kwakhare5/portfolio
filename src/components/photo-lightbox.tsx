"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import type { PhotoItem } from "@/data/resume";

interface PhotoLightboxProps {
  readonly photos: readonly PhotoItem[];
  readonly activeIndex: number | null;
  readonly onClose: () => void;
  readonly onIndexChange: (index: number) => void;
}

export function PhotoLightbox({
  photos,
  activeIndex,
  onClose,
  onIndexChange,
}: PhotoLightboxProps) {
  const isOpen = activeIndex !== null;
  const closeRef = useRef<HTMLButtonElement>(null);
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  const handlePrev = useCallback(() => {
    if (activeIndex === null) return;
    onIndexChange(activeIndex === 0 ? photos.length - 1 : activeIndex - 1);
  }, [activeIndex, photos.length, onIndexChange]);

  const handleNext = useCallback(() => {
    if (activeIndex === null) return;
    onIndexChange(activeIndex === photos.length - 1 ? 0 : activeIndex + 1);
  }, [activeIndex, photos.length, onIndexChange]);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus();

    return () => {
      previouslyFocused?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowRight") {
        handleNext();
      } else if (e.key === "Tab") {
        const focusables = [closeRef.current, prevRef.current, nextRef.current].filter(
          (el): el is HTMLButtonElement => el !== null
        );
        if (focusables.length === 0) return;

        const currentIndex = focusables.indexOf(document.activeElement as HTMLButtonElement);
        e.preventDefault();
        if (e.shiftKey) {
          const prevIndex = currentIndex <= 0 ? focusables.length - 1 : currentIndex - 1;
          focusables[prevIndex].focus();
        } else {
          const nextIndex = currentIndex === -1 || currentIndex >= focusables.length - 1 ? 0 : currentIndex + 1;
          focusables[nextIndex].focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, handlePrev, handleNext]);

  useEffect(() => {
    if (!isOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  if (activeIndex === null) return null;

  const currentPhoto = photos[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Enlarged photo preview"
      onClick={onClose}
      className="lightbox-backdrop fixed inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-md p-3 sm:p-8 cursor-zoom-out"
    >
      {/* Top Bar: Counter & Close */}
      <div className="absolute top-4 sm:top-6 pt-[env(safe-area-inset-top)] inset-x-4 sm:inset-x-8 flex items-center justify-between z-50">
        <span className="font-mono text-xs leading-4 text-muted-foreground select-none">
          {activeIndex + 1} / {photos.length}
        </span>

        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="size-9 rounded-full bg-muted border border-border flex items-center justify-center text-foreground hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-[transform,background-color] duration-150 ease-out cursor-pointer active:scale-[0.96]"
          aria-label="Close preview"
        >
          <span aria-hidden="true" className="text-lg leading-none">×</span>
        </button>
      </div>

      {/* Navigation Arrows */}
      <div
        className="absolute bottom-5 pb-[env(safe-area-inset-bottom)] inset-x-0 flex items-center justify-center gap-6 sm:contents z-50"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={prevRef}
          type="button"
          onClick={handlePrev}
          className="sm:absolute sm:left-6 sm:top-1/2 sm:-translate-y-1/2 z-50 size-10 rounded-full bg-muted border border-border flex items-center justify-center text-foreground hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-[transform,background-color] duration-150 ease-out cursor-pointer active:scale-[0.96]"
          aria-label="Previous photo"
        >
          <span aria-hidden="true" className="text-lg leading-none">‹</span>
        </button>

        <button
          ref={nextRef}
          type="button"
          onClick={handleNext}
          className="sm:absolute sm:right-6 sm:top-1/2 sm:-translate-y-1/2 z-50 size-10 rounded-full bg-muted border border-border flex items-center justify-center text-foreground hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-[transform,background-color] duration-150 ease-out cursor-pointer active:scale-[0.96]"
          aria-label="Next photo"
        >
          <span aria-hidden="true" className="text-lg leading-none">›</span>
        </button>
      </div>

      {/* Active Image Container */}
      <div
        key={currentPhoto.url}
        className="lightbox-media relative max-h-[90dvh] max-w-[95vw] sm:max-w-[min(85vw,calc(100vw-9rem))] flex flex-col items-center gap-3 select-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative max-h-[68dvh] sm:max-h-[82dvh] max-w-[92vw] sm:max-w-[min(85vw,calc(100vw-9rem))] overflow-hidden">
          <Image
            src={currentPhoto.url}
            alt={currentPhoto.caption || "Photo"}
            width={1500}
            height={2000}
            unoptimized
            priority
            className="h-auto max-h-[68dvh] sm:max-h-[80dvh] w-auto max-w-[92vw] sm:max-w-[min(85vw,calc(100vw-9rem))] object-contain"
          />
        </div>
        {currentPhoto.caption && (
          <p className="text-center text-sm sm:text-base leading-[1.6] font-[450] text-muted-foreground">
            {currentPhoto.caption}
          </p>
        )}
      </div>
    </div>
  );
}
