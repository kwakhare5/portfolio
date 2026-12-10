"use client";

import { useState } from "react";
import Link from "next/link";
import type { PhotoItem } from "@/data/resume";
import { PhotoLightbox } from "@/components/photo-lightbox";
import { PhotoCard } from "@/components/photo-card";

const PREVIEW_COUNT = 4;

export function PhotoGrid({
  photos,
  variant,
}: {
  photos: readonly PhotoItem[];
  variant: "preview" | "gallery";
}) {
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const preview = variant === "preview";
  const gridPhotos = preview ? photos.slice(0, PREVIEW_COUNT) : photos;

  return (
    <div className="w-full flex flex-col gap-4">
      <div
        className={`grid grid-cols-2 w-full ${
          preview ? "sm:grid-cols-4 gap-x-3.5 gap-y-5 sm:gap-4" : "sm:grid-cols-3 gap-x-3.5 gap-y-5 sm:gap-5"
        }`}
      >
        {gridPhotos.map((photo, index) => (
          <PhotoCard
            key={photo.url}
            photo={photo}
            index={index}
            onClick={() => setActivePhotoIndex(index)}
            sizes={preview ? "(max-width: 640px) 45vw, 160px" : "(max-width: 640px) 45vw, 220px"}
          />
        ))}
      </div>

      {preview && (
        <div className="text-sm sm:text-base leading-[1.6] font-[450] text-muted-foreground flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
          <span>
            showing {PREVIEW_COUNT} of {photos.length} photos
          </span>
          <Link
            href="/artifacts"
            className="link-rule focus-ring relative inline-flex items-center gap-0.5 font-medium text-[var(--notion-blue-text)] after:absolute after:-inset-2 after:content-[''] touch-manipulation"
          >
            <span>see all {photos.length} photos</span>
          </Link>
        </div>
      )}

      <PhotoLightbox
        photos={photos}
        activeIndex={activePhotoIndex}
        onClose={() => setActivePhotoIndex(null)}
        onIndexChange={setActivePhotoIndex}
      />
    </div>
  );
}