import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ModeToggle } from "@/components/mode-toggle";
import { ProjectRow } from "@/components/entry-row";
import { SiteFooter } from "@/components/site-footer";
import { DATA, SITE_NAME } from "@/data/resume";

function getProject(slug: string) {
  return DATA.featuredProjects.find((project) => project.slug === slug);
}

export const dynamicParams = false;

export function generateStaticParams() {
  return DATA.featuredProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  const fullTitle = `${project.title} | ${DATA.name}`;

  return {
    title: project.title,
    description: project.oneLiner,
    alternates: { canonical: `/builds/${project.slug}` },
    openGraph: {
      title: fullTitle,
      description: project.oneLiner,
      url: `${DATA.url}/builds/${project.slug}`,
      siteName: SITE_NAME,
      locale: "en_US",
      type: "website",
      images: [{ url: "/me-og.png", width: 1200, height: 630, alt: fullTitle }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: project.oneLiner,
      images: ["/me-og.png"],
      creator: "@kwakhare5",
    },
  };
}

const LINK_ACTION =
  "group relative inline-flex items-center gap-1.5 font-medium text-foreground after:absolute after:-inset-2 after:content-[''] touch-manipulation focus-ring";

function ExternalArrow() {
  return (
    <svg
      aria-hidden="true"
      width={12}
      height={12}
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-3 h-3 shrink-0 text-muted-foreground transition-[color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
    >
      <path d="M3.5 8.5 8.5 3.5" />
      <path d="M4.5 3.5h4v4" />
    </svg>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const otherProjects = DATA.featuredProjects.filter((item) => item.slug !== project.slug);

  return (
    <section className="flex flex-col">
      <div className="flex items-center justify-between text-sm sm:text-base leading-[1.6] font-[450]">
        <Link
          href="/#builds"
          className="link-rule focus-ring relative inline-flex items-center gap-1.5 text-muted-foreground hover:text-[#0a0a0a] dark:hover:text-foreground after:absolute after:-inset-2 after:content-[''] touch-manipulation"
        >
          <span aria-hidden="true">←</span>
          <span>back to builds</span>
        </Link>
        <ModeToggle />
      </div>

      <header className="mt-9 sm:mt-12 md:mt-14 flex flex-col gap-3">
        <h1 className="text-lg sm:text-[22px] leading-7 font-medium tracking-tight text-foreground">
          {project.title}
        </h1>

        <p className="text-sm sm:text-base leading-[1.6] font-[450] text-body">{project.oneLiner}</p>

        <div className="pt-1 flex flex-wrap items-center gap-5 text-sm sm:text-base leading-[1.6] font-[450]">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={LINK_ACTION}>
              <span aria-hidden="true" className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 shrink-0" />
              <span className="link-rule group-hover:decoration-current">live</span>
              <ExternalArrow />
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={LINK_ACTION}>
              <svg
                aria-hidden="true"
                width={16}
                height={16}
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-4 h-4 shrink-0"
              >
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
              </svg>
              <span className="link-rule group-hover:decoration-current">GitHub</span>
              <ExternalArrow />
            </a>
          )}
        </div>
      </header>

      <div className="mt-10 sm:mt-14 md:mt-16 space-y-10 sm:space-y-14 md:space-y-16">
        <section className="space-y-3">
          <h2 className="flex items-baseline gap-2 text-sm sm:text-base leading-[1.6] font-medium text-[var(--notion-blue-text)]">
            <span className="font-mono select-none" aria-hidden="true">#</span>
            <span>why</span>
          </h2>
          <p className="text-sm sm:text-base leading-[1.6] font-[450] text-body">{project.why}</p>
        </section>

        <section className="space-y-3">
          <h2 className="flex items-baseline gap-2 text-sm sm:text-base leading-[1.6] font-medium text-[var(--notion-green-text)]">
            <span className="font-mono select-none" aria-hidden="true">#</span>
            <span>how</span>
          </h2>
          <div className="space-y-3 sm:space-y-4 text-sm sm:text-base leading-[1.6] font-[450] text-body">
            {project.how.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            <p className="pt-1 text-muted-foreground">
              <span className="text-body">built with</span> {project.stack.join(", ")}
            </p>
          </div>
        </section>
      </div>

      <nav className="mt-10 sm:mt-14 md:mt-16 border-t border-border pt-6 sm:pt-8" aria-label="Other builds">
        <p className="text-sm sm:text-base leading-[1.6] font-medium text-muted-foreground">other builds</p>
        <div className="rows-spotlight mt-3 flex flex-col">
          {otherProjects.map((other) => (
            <ProjectRow key={other.slug} project={other} />
          ))}
        </div>
      </nav>

      <SiteFooter className="mt-10 sm:mt-14 md:mt-16" />
    </section>
  );
}
