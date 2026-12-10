import { DATA } from "@/data/resume";

export function SiteFooter({ className = "" }: { readonly className?: string }) {
  return (
    <footer
      className={`pt-6 sm:pt-8 border-t border-border text-sm sm:text-base leading-[1.6] font-[450] text-muted-foreground tabular-nums ${className}`.trim()}
    >
      © {new Date().getFullYear()} {DATA.name}
    </footer>
  );
}
