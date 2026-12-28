import { lazy, Suspense } from "react";
import { ArrowDown, Download, HardDrive, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { useI18n } from "../lib/i18n";
import type { DetectedOS, ReleaseAsset, ReleaseInfo } from "../lib/release";
import { AppleIcon, LinuxIcon, WindowsIcon } from "./OsIcons";

const AppShowcase = lazy(() =>
  import("./AppShowcase").then((m) => ({ default: m.AppShowcase }))
);

function osLabel(detected: DetectedOS): string {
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

function osIcon(detected: DetectedOS) {
  if (detected === "windows") return WindowsIcon;
  if (detected === "linux") return LinuxIcon;
  return AppleIcon;
}

function fadeDelay(ms: number) {
  return { animationDelay: `${ms}ms` };
}

export function Hero({
  release,
  detectedOS,
  primaryAsset,
}: {
  release: ReleaseInfo;
  detectedOS: DetectedOS;
  primaryAsset: ReleaseAsset;
}) {
  const { t } = useI18n();
  const PrimaryOsIcon = osIcon(detectedOS);
  const activeOsName = osLabel(detectedOS);

  return (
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
            style={fadeDelay(60)}
          >
            {t("hero.titleLine1")}
            <br />
            <span className="gradient-text">{t("hero.titleLine2")}</span>
          </h1>

          <p
            className="animate-fade-up mx-auto mt-6 max-w-[700px] text-[15.5px] leading-relaxed text-ink-2 sm:text-[17px] [text-wrap:balance]"
            style={fadeDelay(120)}
          >
            {t("hero.subtitle")}
          </p>

          <div
            className="animate-fade-up mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
            style={fadeDelay(180)}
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

          <p className="animate-fade-up mt-3 text-xs text-ink-3" style={fadeDelay(220)}>
            {primaryAsset.sizeMB
              ? t("hero.detected", {
                  os: activeOsName,
                  format: primaryAsset.format,
                  size: `${primaryAsset.sizeMB.toFixed(1)} MB`,
                })
              : t("hero.detectedNoSize", { os: activeOsName, format: primaryAsset.format })}
          </p>

          <div
            className="animate-fade-up mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-ink-2"
            style={fadeDelay(260)}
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

        <div className="animate-fade-up mt-14 sm:mt-16" style={fadeDelay(300)}>
          <Suspense fallback={<div className="min-h-[420px]" aria-hidden="true" />}>
            <AppShowcase />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
