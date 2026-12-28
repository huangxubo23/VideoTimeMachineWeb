import { Cast, Check, Cpu, Film, Globe, Layers, Radio, type LucideIcon } from "lucide-react";
import { useI18n } from "../lib/i18n";

const FEATURES: { id: string; icon: LucideIcon; accent: string }[] = [
  { id: "f1", icon: Globe, accent: "text-brand bg-brand-soft" },
  { id: "f2", icon: Cast, accent: "text-live bg-live-soft" },
  { id: "f3", icon: Radio, accent: "text-ok bg-ok-soft" },
  { id: "f4", icon: Film, accent: "text-info bg-info-soft" },
  { id: "f5", icon: Cpu, accent: "text-warn bg-warn-soft" },
  { id: "f6", icon: Layers, accent: "text-brand bg-brand-soft" },
];

const STEPS = ["01", "02", "03"] as const;

export function FeaturesSection() {
  const { t } = useI18n();

  return (
    <section id="features" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            {t("features.eyebrow")}
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {t("features.title")}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{t("features.desc")}</p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ id, icon: Icon, accent }) => (
            <article
              key={id}
              className="surface-card surface-card-hover flex flex-col rounded-2xl p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <div className={`flex size-10 items-center justify-center rounded-xl ${accent}`}>
                  <Icon className="size-5" />
                </div>
                <span className="rounded-full bg-panel-2 px-2.5 py-0.5 text-[11px] font-medium text-ink-3">
                  {t(`${id}.tag`)}
                </span>
              </div>
              <h3 className="mt-5 text-[17px] font-semibold tracking-tight text-ink">
                {t(`${id}.title`)}
              </h3>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-ink-2">{t(`${id}.desc`)}</p>
              <ul className="mt-5 flex flex-col gap-2 border-t border-line pt-4">
                {(["b1", "b2", "b3"] as const).map((b) => (
                  <li key={b} className="flex items-start gap-2 text-[12.5px] text-ink-2">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-ok" />
                    <span>{t(`${id}.${b}`)}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WorkflowSection() {
  const { t } = useI18n();

  return (
    <section className="border-y border-line bg-panel-2 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            {t("workflow.eyebrow")}
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {t("workflow.title")}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {STEPS.map((num, i) => (
            <div key={num} className="surface-card rounded-2xl p-6">
              <div className="font-mono text-2xl font-bold text-brand">{num}</div>
              <h3 className="mt-3 text-base font-semibold text-ink">
                {t(`workflow.s${i + 1}.title`)}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-ink-2">
                {t(`workflow.s${i + 1}.desc`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
