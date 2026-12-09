import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { CopyEmail } from "@/components/copy-email";
import { ProjectRow } from "@/components/entry-row";
import { GitHubCalendar } from "@/components/github-calendar";
import { LocalClock } from "@/components/local-clock";
import { PhotoGrid } from "@/components/photo-grid";
import { ModeToggle } from "@/components/mode-toggle";
import { SiteFooter } from "@/components/site-footer";
import { DATA, ROLE } from "@/data/resume";
import { fetchContributions } from "@/lib/github";

export const revalidate = 3600;

const BRAND_ICON = "mr-1 inline-block h-[0.875em] w-auto align-[-0.12em]";

const LINK_NAV =
  "link-rule focus-ring relative inline-flex items-center font-medium text-[#0a0a0a] dark:text-foreground after:absolute after:-inset-2 after:content-[''] touch-manipulation";

const LINK_PROSE =
  "link-rule focus-ring font-medium text-[#0a0a0a] dark:text-foreground";

export default async function Page() {
  const { name, avatarUrl, featuredProjects, coreStack, contact } = DATA;
  const initialContributions = await fetchContributions(3000).catch(() => null);

  return (
    <main className="w-full flex flex-col space-y-10 sm:space-y-14 md:space-y-16">
      {/* -- 1. Header & Identity -------------------------------------------- */}
      <section className="flex flex-col gap-9 sm:gap-12 md:gap-14">
        <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 text-sm sm:text-base leading-[1.6] font-[450]">
          <nav className="flex flex-wrap items-center gap-3 sm:gap-4">
            <a href="#builds" className={LINK_NAV}>
              builds
            </a>
            <a href="#activity" className={LINK_NAV}>
              activity
            </a>
            <Link href="/artifacts" className={LINK_NAV}>
              artifacts
            </Link>
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-4">
            <LocalClock />
            <ModeToggle />
          </div>
        </div>

        <div className="flex flex-col gap-4 sm:gap-5 md:gap-6">
          <div className="flex items-center gap-3">
            <div className="relative size-10 sm:size-11 shrink-0 overflow-hidden rounded-full border border-border bg-muted">
              <Image
                src={avatarUrl}
                alt={name}
                fill
                sizes="132px"
                quality={95}
                priority
                className="object-cover"
              />
            </div>

            <div className="min-w-0">
              <h1 className="text-sm sm:text-base leading-[1.6] font-medium text-foreground">{name}</h1>
              <p className="text-sm sm:text-base leading-[1.6] font-[450] text-muted-foreground">{ROLE}</p>
            </div>
          </div>

          <div className="space-y-3 sm:space-y-4 text-sm sm:text-base leading-[1.6] font-[450] text-body">
            <p>
              I build AI agents and full-stack apps with{" "}
              <span className="whitespace-nowrap">
                <Image src="/icons/python.svg" alt="" width={16} height={16} unoptimized className={BRAND_ICON} />
                Python
              </span>{" "}
              and{" "}
              <span className="whitespace-nowrap">
                <Image src="/icons/typescript.svg" alt="" width={16} height={16} unoptimized className={BRAND_ICON} />
                TypeScript
              </span>
              . Grocer is one of them, which got me into the{" "}
              <a
                href="https://mcp.swiggy.com/builders/"
                target="_blank"
                rel="noopener noreferrer"
                className={`whitespace-nowrap ${LINK_PROSE}`}
              >
                <Image src="/icons/swiggy.svg" alt="" width={16} height={16} unoptimized className={BRAND_ICON} />
                Swiggy Builder Club
              </a>
              .
            </p>

            <p>
              Find me on{" "}
              {contact.socials.map((social, idx) => (
                <Fragment key={social.name}>
                  {idx > 0 && (idx === contact.socials.length - 1 ? ", or " : ", ")}
                  {social.name === "Email" ? (
                    <CopyEmail email={social.url.replace(/^mailto:/, "")} className={LINK_PROSE} />
                  ) : (
                    <a
                      href={social.url}
                      {...(social.url.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className={LINK_PROSE}
                    >
                      {social.name}
                    </a>
                  )}
                </Fragment>
              ))}
              .
            </p>
          </div>
        </div>
      </section>

      {/* -- 2. Builds ------------------------------------------------------- */}
      <section id="builds" className="space-y-3">
        <h2 className="flex items-baseline gap-2 text-sm sm:text-base leading-[1.6] font-medium text-[var(--notion-blue-text)]">
          <span className="font-mono select-none" aria-hidden="true">#</span>
          <span>
            builds
            <sup className="ml-1 text-[0.72em] leading-none font-normal tabular-nums text-muted-foreground/75">
              {featuredProjects.length}
            </sup>
          </span>
        </h2>

        <div className="rows-spotlight flex flex-col">
          {featuredProjects.map((project) => (
            <ProjectRow key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* -- 3. Stack -------------------------------------------------------- */}
      <section id="stack" className="space-y-3">
        <h2 className="flex items-baseline gap-2 text-sm sm:text-base leading-[1.6] font-medium text-[var(--notion-amber-text)]">
          <span className="font-mono select-none" aria-hidden="true">#</span>
          <span>stack</span>
        </h2>

        <div className="flex flex-col">
          {coreStack.map((group) => (
            <div
              key={group.category}
              className="flex min-w-0 flex-col gap-0.5 py-1.5 text-sm sm:text-base leading-[1.6] font-[450] sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <span className="text-body shrink-0">{group.category}</span>
              <span
                aria-hidden="true"
                className="hidden min-w-6 flex-1 self-center border-b border-dotted border-border sm:block"
              />
              <span className="text-muted-foreground sm:text-right">
                {group.items.join(", ")}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* -- 4. Activity ----------------------------------------------------- */}
      <section id="activity" className="space-y-3">
        <h2 className="flex items-baseline gap-2 text-sm sm:text-base leading-[1.6] font-medium text-[var(--notion-green-text)]">
          <span className="font-mono select-none" aria-hidden="true">#</span>
          <span>activity</span>
        </h2>

        <GitHubCalendar initialData={initialContributions} />
      </section>

      {/* -- 5. Artifacts ---------------------------------------------------- */}
      <section id="artifacts" className="space-y-3">
        <h2 className="flex items-baseline gap-2 text-sm sm:text-base leading-[1.6] font-medium text-[var(--notion-blue-text)]">
          <span className="font-mono select-none" aria-hidden="true">#</span>
          <span>
            artifacts
            <sup className="ml-1 text-[0.72em] leading-none font-normal tabular-nums text-muted-foreground/75">
              {DATA.photos.length}
            </sup>
          </span>
        </h2>

        <PhotoGrid photos={DATA.photos} variant="preview" />
      </section>

      {/* -- 6. Footer ------------------------------------------------------- */}
      <SiteFooter />
    </main>
  );
}
