import Link from "next/link";
import type { ProjectSpec } from "@/data/resume";

export function ProjectRow({
  project,
  showSummary = true,
}: {
  readonly project: ProjectSpec;
  readonly showSummary?: boolean;
}) {
  return (
    <Link
      href={`/builds/${project.slug}`}
      className="group flex min-w-0 flex-col gap-0.5 py-1 text-base leading-7 font-[450] sm:flex-row sm:items-center sm:justify-between sm:gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <span className="text-body group-hover:text-[#0a0a0a] dark:group-hover:text-foreground transition-colors shrink-0">
        {project.title}
      </span>
      {showSummary && (
        <>
          <span
            aria-hidden="true"
            className="hidden min-w-6 flex-1 border-b border-dotted border-border sm:block"
          />
          <span className="text-muted-foreground group-hover:text-body transition-colors sm:text-right">
            {project.summary}
          </span>
        </>
      )}
    </Link>
  );
}
