import { Sparkles } from "lucide-react";
import { useI18n } from "../lib/i18n";
import { formatReleaseDate, type ReleaseInfo } from "../lib/release";

function parseNotesBlocks(text: string): { heading?: string; body: string }[] {
  const blocks = text
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);
  return blocks.map((block) => {
    const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
    if (lines.length >= 2) {
      return { heading: lines[0], body: lines.slice(1).join(" ") };
    }
    return { body: lines[0] || block };
  });
}

export function ReleaseNotesSection({ release }: { release: ReleaseInfo }) {
  const { lang, t } = useI18n();
  const isZh = lang === "zh-CN";
  const rawNotes = isZh ? release.notesZh : release.notesEn;
  const blocks = parseNotesBlocks(rawNotes);
  const showFallbackNotice = !isZh && release.source === "live" && release.notesEn === release.notesZh;

  return (
    <section id="release" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            {t("release.eyebrow")}
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {t("release.title")}
          </h2>
        </div>

        <div className="surface-card mt-10 overflow-hidden rounded-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-panel-2 px-6 py-4">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 font-mono text-xs font-semibold text-brand-deep">
                <Sparkles className="size-3.5" />
                {t("release.badge", { version: release.version })}
              </span>
              <span className="text-xs text-ink-3">
                {t("release.date", { date: formatReleaseDate(release.pubDate, lang) })}
              </span>
            </div>
          </div>

          <div className="divide-y divide-line px-6 py-2">
            {showFallbackNotice && (
              <p className="py-3 text-xs text-ink-3">{t("release.noteEnFallback")}</p>
            )}
            {blocks.map((block, i) => (
              <div key={i} className="py-4">
                {block.heading && (
                  <h3 className="text-[14.5px] font-semibold text-ink">{block.heading}</h3>
                )}
                <p className={`${block.heading ? "mt-1.5" : ""} text-[13.5px] leading-relaxed text-ink-2`}>
                  {block.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
