import { CheckCircle2, Download, ShieldCheck } from "lucide-react";
import { useI18n } from "../lib/i18n";
import {
  formatReleaseDate,
  type DetectedOS,
  type ReleaseAsset,
  type ReleaseInfo,
} from "../lib/release";
import { AppleIcon, LinuxIcon, WindowsIcon } from "./OsIcons";

export function DownloadSection({
  release,
  detectedOS,
}: {
  release: ReleaseInfo;
  detectedOS: DetectedOS;
}) {
  const { lang, t } = useI18n();

  const winAssets = release.assets.filter((a) => a.os === "windows");
  const macAssets = release.assets.filter((a) => a.os === "macos");
  const linuxAssets = release.assets.filter((a) => a.os === "linux");

  const isWin = detectedOS === "windows";
  const isMac = detectedOS === "macos-arm" || detectedOS === "macos-intel";
  const isLinux = detectedOS === "linux";

  const cards: {
    key: string;
    title: string;
    req: string;
    note: string;
    icon: typeof WindowsIcon;
    highlighted: boolean;
    assets: ReleaseAsset[];
  }[] = [
    {
      key: "windows",
      title: t("download.win.title"),
      req: t("download.win.req"),
      note: t("download.win.note"),
      icon: WindowsIcon,
      highlighted: isWin,
      assets: winAssets,
    },
    {
      key: "macos",
      title: t("download.mac.title"),
      req: t("download.mac.req"),
      note: t("download.mac.note"),
      icon: AppleIcon,
      highlighted: isMac,
      assets: macAssets,
    },
    {
      key: "linux",
      title: t("download.linux.title"),
      req: t("download.linux.req"),
      note: t("download.linux.note"),
      icon: LinuxIcon,
      highlighted: isLinux,
      assets: linuxAssets,
    },
  ];

  return (
    <section id="download" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            {t("download.eyebrow")}
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            {t("download.title")}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{t("download.desc")}</p>

          <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-line bg-panel px-4 py-1.5 text-xs text-ink-2 shadow-card">
            <CheckCircle2
              className={`size-3.5 ${release.source === "live" ? "text-ok" : "text-brand"}`}
            />
            <span className="font-semibold text-ink">
              {t("download.version", { version: release.version })}
            </span>
            <span className="text-ink-4">·</span>
            <span>
              {t("download.updated", { date: formatReleaseDate(release.pubDate, lang) })}
            </span>
            <span className="hidden text-ink-4 sm:inline">·</span>
            <span className="hidden text-ink-3 sm:inline">
              {release.source === "live" ? t("download.liveBadge") : t("download.fallbackBadge")}
            </span>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.key}
                className={`flex flex-col rounded-2xl border p-6 transition-all ${
                  card.highlighted
                    ? "border-brand bg-panel shadow-elevated ring-2 ring-brand-glow"
                    : "border-line bg-panel shadow-card"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex size-11 items-center justify-center rounded-xl ${
                        card.highlighted
                          ? "bg-brand text-white shadow-brand"
                          : "bg-panel-2 text-ink"
                      }`}
                    >
                      <Icon className="size-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-ink">{card.title}</h3>
                      <p className="text-xs text-ink-3">{card.req}</p>
                    </div>
                  </div>
                  {card.highlighted && (
                    <span className="shrink-0 rounded-full bg-brand-soft px-2.5 py-0.5 text-[11px] font-semibold text-brand-deep">
                      {t("download.recommended")}
                    </span>
                  )}
                </div>

                <div className="mt-6 flex flex-col gap-2.5">
                  {card.assets.map((asset) => {
                    const isPrimary =
                      (card.highlighted &&
                        (asset.id === detectedOS ||
                          (detectedOS === "linux" && asset.id === "linux-appimage"))) ||
                      (!card.highlighted && Boolean(asset.recommended));
                    return (
                      <a
                        key={asset.id}
                        href={asset.url}
                        rel="noopener noreferrer"
                        className={`group flex items-center justify-between gap-3 rounded-xl border px-3.5 py-3 transition-all ${
                          isPrimary && card.highlighted
                            ? "border-brand bg-brand text-white shadow-brand hover:bg-brand-hover"
                            : "border-line bg-panel-2 text-ink hover:border-brand-border hover:bg-brand-soft"
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-[13.5px] font-semibold">
                            <span className="truncate">{asset.archLabel}</span>
                            <span
                              className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-medium ${
                                isPrimary && card.highlighted
                                  ? "bg-white/20 text-white"
                                  : "bg-panel text-ink-3"
                              }`}
                            >
                              {asset.format}
                            </span>
                          </div>
                          <div
                            className={`mt-0.5 truncate font-mono text-[11px] ${
                              isPrimary && card.highlighted ? "text-white/80" : "text-ink-3"
                            }`}
                          >
                            {asset.sizeMB ? t("download.size", { size: asset.sizeMB.toFixed(1) }) : asset.fileName}
                          </div>
                        </div>
                        <Download
                          className={`size-4 shrink-0 transition-transform group-hover:translate-y-0.5 ${
                            isPrimary && card.highlighted ? "text-white" : "text-brand"
                          }`}
                        />
                      </a>
                    );
                  })}
                </div>

                <p className="mt-5 text-xs leading-relaxed text-ink-3">{card.note}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 rounded-xl border border-line bg-panel px-4 py-3 text-center text-xs text-ink-3">
          <ShieldCheck className="size-4 shrink-0 text-ok" />
          <span>{t("download.sigNote")}</span>
        </div>
      </div>
    </section>
  );
}
