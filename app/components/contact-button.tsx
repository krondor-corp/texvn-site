import { contactHref, site } from "@/lib/site";

export function ContactButton({ className }: { className?: string }) {
  return (
    <div
      className={["flex flex-wrap items-center gap-x-4 gap-y-2", className]
        .filter(Boolean)
        .join(" ")}
    >
      <a
        href={contactHref}
        className="inline-flex h-11 items-center justify-center whitespace-nowrap bg-primary px-6 font-mono text-[0.8rem] font-medium uppercase tracking-wide text-primary-foreground ring-offset-background transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        Work with us
      </a>
      <span className="font-mono text-[0.75rem] text-muted-foreground">
        or write to{" "}
        <a
          href={`mailto:${site.email}`}
          className="text-foreground underline underline-offset-[0.25em] decoration-1 hover:decoration-2"
        >
          {site.email}
        </a>
      </span>
    </div>
  );
}
