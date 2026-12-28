import { useI18n, type Lang } from "../lib/i18n";

const LANGS: { code: Lang; label: string }[] = [
  { code: "zh-CN", label: "简体中文" },
  { code: "en", label: "English" },
];

const DOWNLOAD_LABELS = [
  "Windows (.exe)",
  "macOS Apple Silicon (.dmg)",
  "macOS Intel (.dmg)",
  "Linux (AppImage / deb / rpm)",
];

const NAV_LINKS = [
  { href: "#showcase", key: "nav.showcase" },
  { href: "#features", key: "nav.features" },
  { href: "#release", key: "nav.release" },
  { href: "#faq", key: "nav.faq" },
] as const;

export function Footer({ version }: { version: string }) {
  const { lang, setLang, t } = useI18n();

  return (
    <footer className="border-t border-line bg-panel">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <img
                src="/logo.png"
                alt={t("brand.name")}
                width="32"
                height="32"
                loading="lazy"
                className="size-8 rounded-[9px] shadow-brand"
              />
              <div>
                <div className="text-[15px] font-semibold text-ink">{t("brand.name")}</div>
                <div className="font-mono text-[11px] text-ink-4">v{version}</div>
              </div>
            </div>
            <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-ink-3">
              {t("footer.desc")}
            </p>
            <p className="mt-3 max-w-md text-[12px] text-ink-4">{t("footer.disclaimer")}</p>
          </div>

          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-ink-3">
              {t("footer.links")}
            </div>
            <ul className="mt-3 flex flex-col gap-2 text-[13px] text-ink-2">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-brand">
                    {t(l.key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-ink-3">
              {t("footer.downloads")}
            </div>
            <ul className="mt-3 flex flex-col gap-2 text-[13px] text-ink-2">
              {DOWNLOAD_LABELS.map((label) => (
                <li key={label}>
                  <a href="#download" className="hover:text-brand">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-xs text-ink-4">
          <span>{t("footer.copyright", { year: new Date().getFullYear() })}</span>
          <div className="flex items-center gap-2">
            {LANGS.map((l, i) => (
              <span key={l.code} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true">/</span>}
                <button
                  type="button"
                  onClick={() => setLang(l.code)}
                  aria-pressed={lang === l.code}
                  className={`rounded px-2 py-1 transition-colors ${
                    lang === l.code ? "bg-brand-soft font-semibold text-brand-deep" : "hover:text-ink"
                  }`}
                >
                  {l.label}
                </button>
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
