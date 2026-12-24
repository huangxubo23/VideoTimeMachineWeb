import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useI18n } from "../lib/i18n";

export function FaqSection() {
  const { t } = useI18n();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const items = [
    { q: t("faq.q1"), a: t("faq.a1") },
    { q: t("faq.q2"), a: t("faq.a2") },
    { q: t("faq.q3"), a: t("faq.a3") },
    { q: t("faq.q4"), a: t("faq.a4") },
    { q: t("faq.q5"), a: t("faq.a5") },
    { q: t("faq.q6"), a: t("faq.a6") },
  ];

  return (
    <section id="faq" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            {t("faq.eyebrow")}
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {t("faq.title")}
          </h2>
        </div>

        <div className="mt-10 flex flex-col gap-3">
          {items.map((item, idx) => {
            const open = openIdx === idx;
            return (
              <div
                key={idx}
                className="surface-card overflow-hidden rounded-xl transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(open ? null : idx)}
                  aria-expanded={open}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[14.5px] font-semibold text-ink transition-colors hover:bg-panel-2"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`size-4 shrink-0 text-ink-3 transition-transform duration-200 ${
                      open ? "rotate-180 text-brand" : ""
                    }`}
                  />
                </button>
                {open && (
                  <div className="border-t border-line px-5 py-4 text-[13.5px] leading-relaxed text-ink-2">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
