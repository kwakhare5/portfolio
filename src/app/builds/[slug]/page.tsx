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
  "relative inline-flex items-center font-medium text-[var(--notion-blue-text)] underline underline-offset-4 decoration-muted-foreground/40 hover:decoration-current transition-colors after:absolute after:-inset-2 after:content-[''] touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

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
      <div className="flex items-center justify-between text-sm leading-6 font-[450]">
        <Link
          href="/#builds"
          className="relative inline-flex items-center gap-1.5 text-muted-foreground hover:text-[#0a0a0a] dark:hover:text-foreground underline underline-offset-4 decoration-muted-foreground/40 hover:decoration-current transition-colors after:absolute after:-inset-2 after:content-[''] touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span aria-hidden="true">←</span>
          <span>back to builds</span>
        </Link>
        <ModeToggle />
      </div>

      <header className="mt-8 flex flex-col gap-3">
        <h1 className="text-[22px] leading-7 font-medium tracking-tight text-foreground">
          {project.title}
        </h1>

        <p className="text-base leading-7 font-[450] text-body">{project.oneLiner}</p>

        <div className="flex flex-wrap items-center gap-4 text-sm leading-6 font-[450]">
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={LINK_ACTION}>
              live
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={LINK_ACTION}>
              GitHub
            </a>
          )}
        </div>

        <div className="space-y-1 pt-1">
          <span className="block text-sm leading-6 font-[450] text-muted-foreground">tools</span>
          <p className="text-base leading-7 font-[450] text-body">{project.stack.join(", ")}</p>
        </div>
      </header>

      <div className="mt-8 space-y-10">
        <section className="space-y-2">
          <h2 className="flex items-baseline gap-2 text-sm leading-6 font-[450] text-[var(--notion-red-text)]">
            <span className="font-mono select-none" aria-hidden="true">#</span>
            <span>the problem</span>
          </h2>
          <p className="text-base leading-7 font-[450] text-body">{project.specs.problem}</p>
        </section>

        <section className="space-y-2">
          <h2 className="flex items-baseline gap-2 text-sm leading-6 font-[450] text-[var(--notion-blue-text)]">
            <span className="font-mono select-none" aria-hidden="true">#</span>
            <span>how it works</span>
          </h2>
          <p className="text-base leading-7 font-[450] text-body">{project.specs.architecture}</p>
        </section>

        <section className="space-y-2">
          <h2 className="flex items-baseline gap-2 text-sm leading-6 font-[450] text-[var(--notion-green-text)]">
            <span className="font-mono select-none" aria-hidden="true">#</span>
            <span>highlights</span>
          </h2>
          <ul className="space-y-2 text-base leading-7 font-[450] text-body">
            {project.specs.highlights.map((highlight, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span aria-hidden="true" className="text-muted-foreground select-none">—</span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
          <p className="pt-1 font-mono text-xs leading-4 text-muted-foreground">
            {project.specs.status}
          </p>
        </section>
      </div>

      <nav className="mt-10 border-t border-border pt-6" aria-label="Other builds">
        <p className="text-sm leading-6 font-[450] text-muted-foreground">other builds</p>
        <div className="mt-2 flex flex-col space-y-1">
          {otherProjects.map((other) => (
            <ProjectRow key={other.slug} project={other} />
          ))}
        </div>
      </nav>

      <SiteFooter className="mt-10" />
    </section>
  );
}
