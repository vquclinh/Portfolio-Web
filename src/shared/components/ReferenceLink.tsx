import { ArrowUpRight, ChevronRight } from "lucide-react";
import type { SourceCollection, SourceRow } from "@/data/references";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/ui/dialog";

const languages = { en: "English", vi: "Vietnamese", fr: "French" };

function SourceEntry({ row }: { row: SourceRow }) {
  const first = row.links[0];
  if (!first) return null;

  const description = (
    <span className="min-w-0 flex-1">
      <span className="block text-sm font-medium leading-5 text-zinc-100">{row.label}</span>
      <span className="mt-0.5 block text-xs leading-4 text-zinc-400">{row.note}</span>
    </span>
  );
  const focus = "rounded-md transition-colors hover:bg-white/5 hover:text-emerald-200 focus-visible:outline-2 focus-visible:outline-emerald-300";
  const layout = "flex items-center gap-3 px-2 py-2.5";

  if (row.links.length === 1) {
    return (
      <a
        className={`${layout} ${focus} text-zinc-400`}
        href={first.href}
        hrefLang={first.language}
        target="_blank"
        rel="noopener noreferrer"
      >
        {description}
        <span className="flex shrink-0 items-center gap-1.5 text-[11px]">
          {first.language?.toUpperCase()}
          <ArrowUpRight aria-hidden="true" className="size-3.5" />
        </span>
      </a>
    );
  }

  return (
    <div className={layout}>
      {description}
      <div role="group" aria-label={row.label} className="flex shrink-0 items-center gap-1">
        {row.links.map(({ href, language }) => (
          <a
            key={href}
            href={href}
            hrefLang={language}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${row.label} · ${language ? languages[language] : row.note}`}
            className={`${focus} inline-flex size-8 items-center justify-center border border-zinc-700 text-[11px] font-medium text-zinc-300 hover:border-emerald-300/40`}
          >
            {language?.toUpperCase() ?? <ArrowUpRight className="size-3.5" aria-hidden="true" />}
          </a>
        ))}
      </div>
    </div>
  );
}

export function SourcesButton({ sources, className = "" }: { sources: SourceCollection; className?: string }) {
  // Count each source once, even when a story is available in multiple languages.
  const count = sources.groups.flatMap((group) => group.rows).filter((row) => row.links.length > 0).length;
  if (!count) return null;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          type="button"
          aria-label={`Sources (${count}) · ${sources.title}`}
          className={`inline-flex min-h-8 cursor-pointer items-center gap-1 rounded-sm text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${className}`}
        >
          Sources ({count})
          <ChevronRight className="size-3.5 opacity-75" aria-hidden="true" />
        </button>
      </DialogTrigger>
      <DialogContent
        className="flex max-h-[90dvh] flex-col gap-0 overflow-hidden border-zinc-800 bg-zinc-900 p-0 text-zinc-100 sm:max-w-md [&>button]:top-3 [&>button]:right-3 [&>button]:p-2"
        onOpenAutoFocus={(event) => {
          // Start at the heading so a long list opens at its beginning on small screens.
          const heading = event.currentTarget instanceof HTMLElement && event.currentTarget.querySelector("h2");
          if (heading) {
            event.preventDefault();
            heading.focus({ preventScroll: true });
          }
        }}
      >
        <DialogHeader className="shrink-0 gap-1.5 border-b border-zinc-800 px-5 py-4 pr-12 text-left">
          <DialogTitle tabIndex={-1} className="text-base font-semibold leading-snug outline-none">
            {sources.title}
          </DialogTitle>
          <DialogDescription className="text-xs leading-5 text-zinc-400">{sources.subtitle}</DialogDescription>
        </DialogHeader>
        <div className="min-h-0 space-y-4 overflow-y-auto overscroll-contain px-3 py-4">
          {sources.groups.map((group) => (
            <section key={group.label} aria-label={group.label}>
              <h3 className="mb-1 px-2 text-[10px] font-semibold tracking-[0.16em] text-emerald-200/80 uppercase">
                {group.label}
              </h3>
              <ul className="divide-y divide-zinc-800">
                {group.rows.map((row) => (
                  <li key={row.label}><SourceEntry row={row} /></li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
