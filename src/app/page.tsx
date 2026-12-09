import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import { ProjectRow } from "@/components/entry-row";
import { GitHubCalendar } from "@/components/github-calendar";
import { PhotoGrid } from "@/components/photo-grid";
import { ModeToggle } from "@/components/mode-toggle";
import { DATA, ROLE } from "@/data/resume";

const BRAND_ICON = "mr-1 inline-block h-[0.875em] w-auto align-[-0.12em]";

const LINK_NAV =
  "relative inline-flex items-center font-medium text-[#0a0a0a] dark:text-foreground underline underline-offset-4 decoration-muted-foreground/40 hover:decoration-foreground transition-colors after:absolute after:-inset-2 after:content-[''] touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

const LINK_PROSE =
  "font-medium text-[#0a0a0a] dark:text-foreground underline underline-offset-4 decoration-muted-foreground/50 hover:decoration-current transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export default function Page() {
  const { name, avatarUrl, featuredProjects, coreStack, contact } = DATA;

  return (
    <main className="w-full flex flex-col space-y-10">
      {/* -- 1. Header & Identity -------------------------------------------- */}
      <section className="reveal flex flex-col gap-8" style={{ animationDelay: "0ms" }}>
        <div className="flex items-center justify-between gap-2 text-sm leading-6 font-[450]">
          <nav className="flex flex-wrap items-center gap-4 sm:gap-5">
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

          <ModeToggle />
        </div>

        <div className="flex items-center gap-3">
          <div className="relative size-11 shrink-0 overflow-hidden rounded-full border border-border bg-muted">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={avatarUrl}
              alt={name}
              width={1768}
              height={1768}
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 size-full object-cover"
            />
          </div>

          <div className="min-w-0 leading-tight">
            <h1 className="text-base leading-5 font-medium text-foreground">{name}</h1>
            <p className="text-sm leading-5 font-[450] text-muted-foreground">{ROLE}</p>
          </div>
        </div>

        <div className="space-y-4 text-base leading-7 font-[450] text-body">
          <p>
            i build AI agents and full-stack apps with{" "}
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
            find me on{" "}
            {contact.socials.map((social, idx) => (
              <Fragment key={social.name}>
                {idx > 0 && (idx === contact.socials.length - 1 ? ", or " : ", ")}
                <a
                  href={social.url}
                  {...(social.url.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className={LINK_PROSE}
                >
                  {social.name === "Email" ? "email" : social.name}
                </a>
              </Fragment>
            ))}
            .
          </p>
        </div>
      </section>

      {/* -- 2. Builds ------------------------------------------------------- */}
      <section id="builds" className="reveal space-y-2" style={{ animationDelay: "100ms" }}>
        <h2 className="flex items-baseline gap-2 text-sm leading-6 font-[450] text-[var(--notion-blue-text)]">
          <span className="font-mono select-none" aria-hidden="true">#</span>
          <span>builds</span>
        </h2>

        <div className="flex flex-col space-y-1">
          {featuredProjects.map((project) => (
            <ProjectRow key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* -- 3. Stack -------------------------------------------------------- */}
      <section id="stack" className="reveal space-y-2" style={{ animationDelay: "200ms" }}>
        <h2 className="flex items-baseline gap-2 text-sm leading-6 font-[450] text-[var(--notion-amber-text)]">
          <span className="font-mono select-none" aria-hidden="true">#</span>
          <span>stack</span>
        </h2>

        <div className="flex flex-col space-y-1">
          {coreStack.map((group) => (
            <div
              key={group.category}
              className="flex min-w-0 flex-col gap-0.5 py-1 text-base leading-7 font-[450] sm:flex-row sm:items-center sm:justify-between sm:gap-4"
            >
              <span className="text-body shrink-0">{group.category}</span>
              <span
                aria-hidden="true"
                className="hidden min-w-6 flex-1 border-b border-dotted border-border sm:block"
              />
              <span className="text-muted-foreground sm:text-right">
                {group.items.join(", ")}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* -- 4. Activity ----------------------------------------------------- */}
      <section id="activity" className="reveal space-y-2" style={{ animationDelay: "300ms" }}>
        <h2 className="flex items-baseline gap-2 text-sm leading-6 font-[450] text-[var(--notion-green-text)]">
          <span className="font-mono select-none" aria-hidden="true">#</span>
          <span>activity</span>
        </h2>

        <GitHubCalendar />
      </section>

      {/* -- 5. Artifacts ---------------------------------------------------- */}
      <section id="artifacts" className="reveal space-y-2" style={{ animationDelay: "400ms" }}>
        <h2 className="flex items-baseline gap-2 text-sm leading-6 font-[450] text-[var(--notion-blue-text)]">
          <span className="font-mono select-none" aria-hidden="true">#</span>
          <span>artifacts</span>
        </h2>

        <PhotoGrid photos={DATA.photos} variant="preview" />
      </section>

      {/* -- 6. Footer ------------------------------------------------------- */}
      <footer className="pt-8 border-t border-border text-sm leading-6 font-[450] text-muted-foreground tabular-nums">
        © {new Date().getFullYear()} {name}
      </footer>
    </main>
  );
}
