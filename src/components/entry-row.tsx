import Link from "next/link";
import type { ProjectSpec } from "@/data/resume";

export function ProjectRow({ project }: { readonly project: ProjectSpec }) {
  return (
    <div className="group relative transition-opacity duration-150 ease-[cubic-bezier(0.23,1,0.32,1)]">
      <Link
        href={`/builds/${project.slug}`}
        className="focus-ring flex min-w-0 flex-col gap-0.5 py-1.5 text-sm sm:text-base leading-[1.6] font-[450] transition-[opacity,color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:opacity-70 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
      >
        <span className="inline-flex items-center gap-1 text-body group-hover:text-[#0a0a0a] dark:group-hover:text-foreground transition-colors duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] shrink-0">
          <span>{project.title}</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-[0.78em] shrink-0 text-muted-foreground opacity-0 -translate-x-0.5 translate-y-0.5 transition-[opacity,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:none)]:opacity-60 [@media(hover:none)]:translate-x-0 [@media(hover:none)]:translate-y-0 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 group-focus-within:translate-y-0"
          >
            <path d="M3.5 8.5 8.5 3.5" />
            <path d="M4.5 3.5h4v4" />
          </svg>
        </span>
        <span
          aria-hidden="true"
          className="hidden min-w-6 flex-1 self-center border-b border-dotted border-border sm:block"
        />
        <span className="text-muted-foreground group-hover:text-body transition-colors duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] sm:text-right">
          {project.summary}
        </span>
      </Link>

      <div
        aria-hidden="true"
        className="pointer-events-none hidden xl:block absolute top-1/2 left-[calc(100%+24px)] 2xl:left-[calc(100%+32px)] z-20 w-56 2xl:w-64 -translate-y-1/2 rounded-md border border-border bg-background/95 p-3.5 opacity-0 scale-[0.98] transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:opacity-100 group-hover:scale-100 group-focus-within:opacity-100 group-focus-within:scale-100"
      >
        <p className="text-xs leading-5 text-body">{project.oneLiner}</p>
        <p className="mt-2 font-mono text-xs leading-4 text-muted-foreground">
          {project.stack.slice(0, 3).join(" · ")}
        </p>
      </div>
    </div>
  );
}
