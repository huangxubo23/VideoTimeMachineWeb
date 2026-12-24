import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  Cast,
  Check,
  Cpu,
  Download,
  Film,
  Globe,
  HardDrive,
  Layers,
  Radio,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import { useI18n } from "./lib/i18n";
import {
  detectVisitorOS,
  FALLBACK_RELEASE,
  fetchLatestRelease,
  getPrimaryAsset,
  type ReleaseInfo,
} from "./lib/release";
import { Navbar } from "./components/Navbar";
import { AppShowcase } from "./components/AppShowcase";
import { DownloadSection } from "./components/DownloadSection";
import { ReleaseNotesSection } from "./components/ReleaseNotesSection";
import { FaqSection } from "./components/FaqSection";
import { AppleIcon, LinuxIcon, WindowsIcon } from "./components/OsIcons";

const SUPPORTED_PLATFORMS = [
  "Douyin / 抖音",
  "TikTok",
  "WeChat Channels / 视频号",
  "Bilibili",
  "Kuaishou / 快手",
  "Xiaohongshu / 小红书",
  "YouTube",
  "Twitch",
  "Huya / 虎牙",
  "Douyu / 斗鱼",
  "Weibo",
  "Kick",
];

function osLabel(detected: ReturnType<typeof detectVisitorOS>): string {
  switch (detected) {
    case "macos-arm":
      return "macOS (Apple Silicon)";
    case "macos-intel":
      return "macOS (Intel)";
    case "linux":
      return "Linux";
    default:
      return "Windows";
  }
}

export default function App() {
  const { lang, setLang, t } = useI18n();
  const [release, setRelease] = useState<ReleaseInfo>(FALLBACK_RELEASE);
  const detectedOS = useMemo(() => detectVisitorOS(), []);
  const primaryAsset = useMemo(
    () => getPrimaryAsset(release, detectedOS),
    [release, detectedOS]
  );

  useEffect(() => {
    const controller = new AbortController();
    fetchLatestRelease(controller.signal)
      .then((info) => setRelease(info))
      .catch(() => {
        /* keep verified fallback */
      });
    return () => controller.abort();
  }, []);

  const PrimaryOsIcon =
    detectedOS === "windows"
      ? WindowsIcon
      : detectedOS === "linux"
        ? LinuxIcon
        : AppleIcon;

  const features = [
    {
      icon: Globe,
      tag: t("f1.tag"),
      title: t("f1.title"),
      desc: t("f1.desc"),
      bullets: [t("f1.b1"), t("f1.b2"), t("f1.b3")],
      accent: "text-brand bg-brand-soft",
    },
    {
      icon: Cast,
      tag: t("f2.tag"),
      title: t("f2.title"),
      desc: t("f2.desc"),
      bullets: [t("f2.b1"), t("f2.b2"), t("f2.b3")],
      accent: "text-live bg-live-soft",
    },
    {
      icon: Radio,
      tag: t("f3.tag"),
      title: t("f3.title"),
      desc: t("f3.desc"),
      bullets: [t("f3.b1"), t("f3.b2"), t("f3.b3")],
      accent: "text-ok bg-ok-soft",
    },
    {
      icon: Film,
      tag: t("f4.tag"),
      title: t("f4.title"),
      desc: t("f4.desc"),
      bullets: [t("f4.b1"), t("f4.b2"), t("f4.b3")],
      accent: "text-info bg-info-soft",
    },
    {
      icon: Cpu,
      tag: t("f5.tag"),
      title: t("f5.title"),
      desc: t("f5.desc"),
      bullets: [t("f5.b1"), t("f5.b2"), t("f5.b3")],
      accent: "text-warn bg-warn-soft",
    },
    {
      icon: Layers,
      tag: t("f6.tag"),
      title: t("f6.title"),
      desc: t("f6.desc"),
      bullets: [t("f6.b1"), t("f6.b2"), t("f6.b3")],
      accent: "text-brand bg-brand-soft",
    },
  ];

  const steps = [
    { num: "01", title: t("workflow.s1.title"), desc: t("workflow.s1.desc") },
    { num: "02", title: t("workflow.s2.title"), desc: t("workflow.s2.desc") },
    { num: "03", title: t("workflow.s3.title"), desc: t("workflow.s3.desc") },
  ];

  const activeOsName = osLabel(detectedOS);

  return (
    <div className="min-h-screen bg-bg text-ink">
      <Navbar version={release.version} />

      <main>
        {/* Hero */}
        <section className="hero-backdrop relative overflow-hidden pb-16 pt-14 sm:pb-24 sm:pt-20">
          <div className="grid-pattern pointer-events-none absolute inset-0" />
          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <a
                href="#release"
                className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-brand-border bg-brand-soft px-3.5 py-1 text-xs font-medium text-brand-deep transition-colors hover:border-brand"
              >
                <Sparkles className="size-3.5 text-brand" />
                <span>{t("hero.badge", { version: release.version })}</span>
              </a>

              <h1
                className="animate-fade-up mt-6 text-4xl font-extrabold tracking-tight text-ink sm:text-5xl lg:text-[58px] lg:leading-[1.12]"
                style={{ animationDelay: "60ms" }}
              >
                {t("hero.titleLine1")}
                <br />
                <span className="gradient-text">{t("hero.titleLine2")}</span>
              </h1>

              <p
                className="animate-fade-up mx-auto mt-6 max-w-[700px] text-[15.5px] leading-relaxed text-ink-2 sm:text-[17px] [text-wrap:balance]"
                style={{ animationDelay: "120ms" }}
              >
                {t("hero.subtitle")}
              </p>

              {/* CTA buttons */}
              <div
                className="animate-fade-up mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
                style={{ animationDelay: "180ms" }}
              >
                <a
                  href={primaryAsset.url}
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-brand px-6 text-[15px] font-semibold text-white shadow-brand transition-all hover:-translate-y-0.5 hover:bg-brand-hover sm:w-auto"
                >
                  <PrimaryOsIcon className="size-4" />
                  <span>{t("hero.ctaDownload", { os: activeOsName })}</span>
                  <Download className="size-4 opacity-85" />
                </a>

                <a
                  href="#download"
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-line-2 bg-panel px-5 text-[14.5px] font-semibold text-ink transition-colors hover:border-brand-border sm:w-auto"
                >
                  <span>{t("hero.ctaAllPlatforms")}</span>
                  <ArrowDown className="size-4 text-ink-3" />
                </a>
              </div>

              <p
                className="animate-fade-up mt-3 text-xs text-ink-3"
                style={{ animationDelay: "220ms" }}
              >
                {primaryAsset.sizeMB
                  ? t("hero.detected", {
                      os: activeOsName,
                      format: primaryAsset.format,
                      size: `${primaryAsset.sizeMB.toFixed(1)} MB`,
                    })
                  : t("hero.detectedNoSize", {
                      os: activeOsName,
                      format: primaryAsset.format,
                    })}
              </p>

              {/* Highlights */}
              <div
                className="animate-fade-up mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-ink-2"
                style={{ animationDelay: "260ms" }}
              >
                <span className="inline-flex items-center gap-1.5">
                  <Zap className="size-3.5 text-brand" />
                  {t("hero.metaBuiltIn")}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <HardDrive className="size-3.5 text-ok" />
                  {t("hero.metaLossless")}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="size-3.5 text-info" />
                  {t("hero.metaUpdater")}
                </span>
              </div>
            </div>

            {/* Interactive App Preview */}
            <div className="animate-fade-up mt-14 sm:mt-16" style={{ animationDelay: "300ms" }}>
              <AppShowcase />
            </div>
          </div>
        </section>

        {/* Supported Platforms Strip */}
        <section className="border-y border-line bg-panel py-10">
          <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
            <p className="text-xs font-medium tracking-wide text-ink-3">
              {t("platforms.label")}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              {SUPPORTED_PLATFORMS.map((name) => (
                <span
                  key={name}
                  className="rounded-lg border border-line bg-panel px-3 py-1.5 text-xs font-medium text-ink-2"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="scroll-mt-20 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <div className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand">
                {t("features.eyebrow")}
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {t("features.title")}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-2">
                {t("features.desc")}
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feat) => {
                const Icon = feat.icon;
                return (
                  <article
                    key={feat.title}
                    className="surface-card surface-card-hover flex flex-col rounded-2xl p-6"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`flex size-10 items-center justify-center rounded-xl ${feat.accent}`}
                      >
                        <Icon className="size-5" />
                      </div>
                      <span className="rounded-full bg-panel-2 px-2.5 py-0.5 text-[11px] font-medium text-ink-3">
                        {feat.tag}
                      </span>
                    </div>
                    <h3 className="mt-5 text-[17px] font-semibold tracking-tight text-ink">
                      {feat.title}
                    </h3>
                    <p className="mt-2.5 text-[13.5px] leading-relaxed text-ink-2">
                      {feat.desc}
                    </p>
                    <ul className="mt-5 flex flex-col gap-2 border-t border-line pt-4">
                      {feat.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2 text-[12.5px] text-ink-2">
                          <Check className="mt-0.5 size-3.5 shrink-0 text-ok" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* How it works */}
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
              {steps.map((step) => (
                <div key={step.num} className="surface-card rounded-2xl p-6">
                  <div className="font-mono text-2xl font-bold text-brand">{step.num}</div>
                  <h3 className="mt-3 text-base font-semibold text-ink">{step.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-ink-2">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Download Center */}
        <DownloadSection release={release} detectedOS={detectedOS} />

        {/* Release Notes */}
        <ReleaseNotesSection release={release} />

        {/* FAQ */}
        <FaqSection />
      </main>

      {/* Footer */}
      <footer className="border-t border-line bg-panel">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2.5">
                <img src="/logo.png" alt={t("brand.name")} className="size-8 rounded-[9px] shadow-brand" />
                <div>
                  <div className="text-[15px] font-semibold text-ink">{t("brand.name")}</div>
                  <div className="font-mono text-[11px] text-ink-4">v{release.version}</div>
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
                <li>
                  <a href="#showcase" className="hover:text-brand">
                    {t("nav.showcase")}
                  </a>
                </li>
                <li>
                  <a href="#features" className="hover:text-brand">
                    {t("nav.features")}
                  </a>
                </li>
                <li>
                  <a href="#release" className="hover:text-brand">
                    {t("nav.release")}
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-brand">
                    {t("nav.faq")}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-ink-3">
                {t("footer.downloads")}
              </div>
              <ul className="mt-3 flex flex-col gap-2 text-[13px] text-ink-2">
                <li>
                  <a href="#download" className="hover:text-brand">
                    Windows (.exe)
                  </a>
                </li>
                <li>
                  <a href="#download" className="hover:text-brand">
                    macOS Apple Silicon (.dmg)
                  </a>
                </li>
                <li>
                  <a href="#download" className="hover:text-brand">
                    macOS Intel (.dmg)
                  </a>
                </li>
                <li>
                  <a href="#download" className="hover:text-brand">
                    Linux (AppImage / deb / rpm)
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-xs text-ink-4">
            <span>{t("footer.copyright", { year: new Date().getFullYear() })}</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setLang("zh-CN")}
                className={`rounded px-2 py-1 transition-colors ${
                  lang === "zh-CN" ? "bg-brand-soft font-semibold text-brand-deep" : "hover:text-ink"
                }`}
              >
                简体中文
              </button>
              <span>/</span>
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded px-2 py-1 transition-colors ${
                  lang === "en" ? "bg-brand-soft font-semibold text-brand-deep" : "hover:text-ink"
                }`}
              >
                English
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
