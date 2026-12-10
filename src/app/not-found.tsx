import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404 | Page Not Found",
  description: "The page you are looking for does not exist.",
};

export default function NotFound() {
  return (
    <main className="min-h-[60vh] flex flex-col items-center justify-center text-center p-4 select-none">
      <div className="flex flex-col items-center max-w-md gap-3 text-sm sm:text-base leading-[1.6]">
        <h1 className="text-lg sm:text-[22px] leading-7 font-medium tracking-tight text-foreground">404</h1>

        <h2 className="font-medium text-foreground">Page not found</h2>

        <p className="max-w-sm font-[450] text-body">
          This page does not exist or has moved.
        </p>

        <div className="pt-2">
          <Link
            href="/"
            className="link-rule focus-ring relative inline-flex items-center gap-1.5 font-medium text-[var(--notion-blue-text)] after:absolute after:-inset-2 after:content-[''] touch-manipulation"
          >
            <span aria-hidden="true">←</span>
            <span>return home</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
