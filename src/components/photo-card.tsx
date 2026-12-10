import Image from "next/image";
import type { PhotoItem } from "@/data/resume";

interface PhotoCardProps {
  readonly photo: PhotoItem;
  readonly index: number;
  readonly onClick: () => void;
  readonly sizes: string;
}

export function PhotoCard({ photo, index, onClick, sizes }: PhotoCardProps) {
  return (
    <figure className="m-0">
      <button
        type="button"
        onClick={onClick}
        className="focus-ring group w-full text-left cursor-zoom-in space-y-3 transition-transform duration-200 ease-out hover:-translate-y-0.5 active:scale-[0.98]"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <Image
            src={photo.url}
            alt={photo.caption || `Photo ${index + 1}`}
            fill
            sizes={sizes}
            quality={90}
            className="object-cover transition-transform duration-200 ease-out group-hover:scale-[1.03]"
          />
        </div>
        <p className="min-w-0 text-sm sm:text-base leading-[1.6] font-[450] text-muted-foreground group-hover:text-[#0a0a0a] dark:group-hover:text-foreground transition-colors duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] line-clamp-2">
          <span className="link-rule group-hover:decoration-current">
            {photo.caption}
          </span>
        </p>
      </button>
    </figure>
  );
}
