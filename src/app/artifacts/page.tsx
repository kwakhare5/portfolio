import Link from "next/link";
import type { Metadata } from "next";
import { ModeToggle } from "@/components/mode-toggle";
import { PhotoGrid } from "@/components/photo-grid";
import { SiteFooter } from "@/components/site-footer";
import { DATA, SITE_NAME } from "@/data/resume";

const ARTIFACTS_TITLE = "Artifacts & Photography | Karan Wakhare";
const ARTIFACTS_DESCRIPTION =
  "Photos from my trips to Dubai, Singapore, Abu Dhabi, Udaipur, and Pune.";

export const metadata: Metadata = {
  title: "Artifacts & Photography",
  description: ARTIFACTS_DESCRIPTION,
  alternates: { canonical: "/artifacts" },
  openGraph: {
    title: ARTIFACTS_TITLE,
    description: ARTIFACTS_DESCRIPTION,
    url: `${DATA.url}/artifacts`,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [{ url: "/me-og.png", width: 1200, height: 630, alt: ARTIFACTS_TITLE }],
  },
  twitter: {
    card: "summary_large_image",
    title: ARTIFACTS_TITLE,
    description: ARTIFACTS_DESCRIPTION,
    images: ["/me-og.png"],
    creator: "@kwakhare5",
  },
};

export default function ArtifactsPage() {
  const photos = DATA.photos;

  return (
    <section className="flex flex-col">
      <div className="flex items-center justify-between text-sm leading-6 font-[450]">
        <Link
          href="/"
          className="relative inline-flex items-center gap-1.5 text-muted-foreground hover:text-[#0a0a0a] dark:hover:text-foreground underline underline-offset-4 decoration-muted-foreground/40 hover:decoration-current transition-colors after:absolute after:-inset-2 after:content-[''] touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <span aria-hidden="true">←</span>
          <span>back to home</span>
        </Link>
        <ModeToggle />
      </div>

      <header className="mt-8 flex flex-col gap-3">
        <div className="flex items-center gap-3 flex-wrap">
          <h1 className="text-[22px] leading-7 font-medium tracking-tight text-foreground">artifacts</h1>
          <span className="text-sm leading-6 font-[450] text-muted-foreground">
            {photos.length} photos
          </span>
        </div>
        <p className="text-base leading-7 font-[450] text-body">{ARTIFACTS_DESCRIPTION}</p>
      </header>

      <div className="mt-6">
        <PhotoGrid photos={photos} variant="gallery" />
      </div>

      <SiteFooter className="mt-10" />
    </section>
  );
}
