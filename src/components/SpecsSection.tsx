import { useI18n } from "../lib/i18n";

export function SpecsSection() {
  const { t } = useI18n();

  const rows = [
    {
      label: t("specs.row.os"),
      win: "Windows 10 / 11 (x64)",
      mac: "macOS 11 Big Sur+ (arm64 / x64)",
      linux: "x86_64 Desktop",
    },
    {
      label: t("specs.row.webview"),
      win: "WebView2",
      mac: "WKWebView",
      linux: "WebKitGTK 4.1",
    },
    {
      label: t("specs.row.saveDir"),
      win: "Documents/VideoTimeMachine",
      mac: "~/Movies/VideoTimeMachine",
      linux: "XDG Videos / Custom",
    },
    {
      label: t("specs.row.gpu"),
      win: "NVENC / QSV / AMF + CPU",
      mac: "VideoToolbox + CPU",
      linux: "CPU (x264 / x265) / System FFmpeg",
    },
    {
      label: t("specs.row.ffmpeg"),
      win: t("specs.bundled"),
      mac: t("specs.bundledMac"),
      linux: t("specs.systemFfmpeg"),
    },
    {
      label: t("specs.row.installer"),
      win: ".exe (NSIS)",
      mac: ".dmg (Apple Silicon / Intel)",
      linux: ".AppImage / .deb / .rpm",
    },
    {
      label: t("specs.row.updater"),
      win: ".exe + .sig (minisign)",
      mac: ".app.tar.gz + .sig (minisign)",
      linux: ".AppImage + .sig (minisign)",
    },
  ];

  return (
    <section
      id="specs"
      aria-labelledby="specs-heading"
      className="scroll-mt-20 border-t border-line bg-panel-2 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            {t("specs.eyebrow")}
          </div>
          <h2
            id="specs-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl"
          >
            {t("specs.title")}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-ink-2">{t("specs.desc")}</p>
        </div>

        <div className="surface-card mt-10 overflow-x-auto rounded-2xl">
          <table className="w-full min-w-[680px] border-collapse text-left text-[13.5px]">
            <caption className="sr-only">{t("specs.caption")}</caption>
            <thead>
              <tr className="border-b border-line bg-panel-2 text-xs font-semibold uppercase tracking-wider text-ink-3">
                <th scope="col" className="px-5 py-3.5">
                  {t("specs.col.item")}
                </th>
                <th scope="col" className="px-5 py-3.5 text-ink">
                  Windows
                </th>
                <th scope="col" className="px-5 py-3.5 text-ink">
                  macOS
                </th>
                <th scope="col" className="px-5 py-3.5 text-ink">
                  Linux
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line bg-panel">
              {rows.map((row) => (
                <tr key={row.label} className="transition-colors hover:bg-panel-2">
                  <th scope="row" className="whitespace-nowrap px-5 py-3.5 font-semibold text-ink">
                    {row.label}
                  </th>
                  <td className="px-5 py-3.5 font-mono text-[12.5px] text-ink-2">{row.win}</td>
                  <td className="px-5 py-3.5 font-mono text-[12.5px] text-ink-2">{row.mac}</td>
                  <td className="px-5 py-3.5 font-mono text-[12.5px] text-ink-2">{row.linux}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
