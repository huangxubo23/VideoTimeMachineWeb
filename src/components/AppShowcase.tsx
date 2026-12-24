import { useState } from "react";
import {
  ArrowDownToLine,
  ArrowRight,
  Cast,
  CheckCircle2,
  Cpu,
  Download,
  FileSpreadsheet,
  Film,
  Globe,
  HardDrive,
  Heart,
  Play,
  Radio,
  Search,
  Smartphone,
  Sparkles,
  Tv,
  Users,
} from "lucide-react";
import { useI18n } from "../lib/i18n";

type TabId = "browser" | "cast" | "monitors" | "library";

export function AppShowcase() {
  const { t } = useI18n();
  const [tab, setTab] = useState<TabId>("browser");

  const tabs: { id: TabId; label: string; icon: typeof Globe; badge?: string }[] = [
    { id: "browser", label: t("mock.nav.browser"), icon: Globe },
    { id: "cast", label: t("mock.nav.cast"), icon: Cast },
    { id: "monitors", label: t("mock.nav.monitors"), icon: Radio, badge: "4" },
    { id: "library", label: t("mock.nav.library"), icon: Film, badge: "2" },
  ];

  return (
    <div id="showcase" className="scroll-mt-24">
      {/* Desktop-style clickable tab bar for mobile */}
      <div className="mb-4 flex flex-wrap gap-1.5 pb-1 md:hidden">
        {tabs.map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? "border-brand-border bg-brand-soft text-brand-deep"
                  : "border-line bg-panel text-ink-2"
              }`}
            >
              <Icon className="size-3.5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* App Window Frame */}
      <div className="overflow-hidden rounded-2xl border border-line-2 bg-panel shadow-window">
        {/* Title bar */}
        <div className="flex h-10 items-center justify-between border-b border-line bg-panel-2 px-4">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-[#ff5f57]" />
            <span className="size-2.5 rounded-full bg-[#febc2e]" />
            <span className="size-2.5 rounded-full bg-[#28c840]" />
          </div>
          <div className="flex items-center gap-2 text-xs font-medium text-ink-3">
            <img src="/logo.png" alt="" className="size-4 rounded" />
            <span>{t("mock.windowTitle")}</span>
          </div>
          <div className="hidden items-center gap-1.5 font-mono text-[10.5px] text-ink-4 sm:flex">
            <HardDrive className="size-3" />
            <span>Tauri v2 · Rust</span>
          </div>
        </div>

        {/* Main Workspace Body */}
        <div className="flex min-h-[430px] flex-col md:flex-row">
          {/* Sidebar (Desktop) */}
          <aside className="hidden w-[212px] shrink-0 flex-col border-r border-line bg-panel-2 p-3 md:flex">
            <div className="mb-3 flex items-center gap-2.5 px-1.5 pt-1">
              <img src="/logo.png" alt="" className="size-7 rounded-[8px] shadow-brand" />
              <div className="min-w-0 leading-tight">
                <div className="truncate text-[13px] font-semibold text-ink">{t("brand.name")}</div>
                <div className="truncate text-[10px] uppercase tracking-wider text-ink-4">
                  Video Time Machine
                </div>
              </div>
            </div>

            <div className="px-2 pb-1.5 pt-2 text-[10px] font-semibold uppercase tracking-wider text-ink-4">
              {t("mock.workspace")}
            </div>

            <div className="flex flex-col gap-1">
              {tabs.map((item) => {
                const Icon = item.icon;
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTab(item.id)}
                    className={`flex h-9 w-full items-center gap-2.5 rounded-[9px] px-2.5 text-left text-[13px] font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand ${
                      active
                        ? "bg-brand-soft text-brand-deep"
                        : "text-ink-2 hover:bg-panel hover:text-ink"
                    }`}
                  >
                    <Icon className={`size-4 shrink-0 ${active ? "text-brand" : "text-ink-3"}`} />
                    <span className="truncate">{item.label}</span>
                    {item.badge && (
                      <span
                        className={`ml-auto inline-flex h-[18px] min-w-[18px] items-center justify-center rounded px-1 font-mono text-[10.5px] font-semibold ${
                          active ? "bg-brand text-white" : "bg-panel text-ink-3"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-auto border-t border-line px-2 pt-3 text-[11px] text-ink-3">
              <div className="flex items-center justify-between">
                <span>{t("mock.storage")}</span>
                <span className="tnum font-semibold text-ink-2">18.4 GB</span>
              </div>
              <div className="mt-1 flex items-center justify-between">
                <span>{t("mock.free")}</span>
                <span className="tnum font-semibold text-ink-2">342.1 GB</span>
              </div>
            </div>
          </aside>

          {/* Content Panel */}
          <div className="flex min-w-0 flex-1 flex-col bg-bg p-4 sm:p-5">
            {tab === "browser" && <BrowserPreview />}
            {tab === "cast" && <CastPreview />}
            {tab === "monitors" && <MonitorsPreview />}
            {tab === "library" && <LibraryPreview />}
          </div>
        </div>
      </div>
    </div>
  );
}

function BrowserPreview() {
  const { t } = useI18n();
  const items = [
    {
      title: t("mock.browser.item1"),
      format: "HLS · 1080P",
      host: "live.example.com",
      live: true,
    },
    {
      title: t("mock.browser.item2"),
      format: "FLV · 1080P60",
      host: "douyin.com",
      live: true,
    },
    {
      title: t("mock.browser.item3"),
      format: "MP4 · 4K H.264",
      host: "bilibili.com",
      live: false,
    },
  ];

  return (
    <div className="flex h-full flex-col gap-3">
      {/* Mini browser tabs & address bar */}
      <div className="flex flex-col gap-2 rounded-xl border border-line bg-panel p-2.5">
        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-1.5 rounded-lg bg-brand-soft px-2.5 py-1 text-[11.5px] font-medium text-brand-deep">
            <Globe className="size-3" />
            <span>{t("mock.browser.tab1")}</span>
          </div>
          <div className="flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-[11.5px] text-ink-3">
            <span>{t("mock.browser.tab2")}</span>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-line bg-panel-2 px-3 py-1.5 text-xs text-ink-3">
          <Search className="size-3.5 shrink-0" />
          <span className="truncate font-mono text-[11.5px]">https://live.douyin.com/studio-replay-2026</span>
          <span className="ml-auto shrink-0 rounded bg-ok-soft px-1.5 py-0.5 text-[10px] font-semibold text-ok">
            {t("mock.browser.found")}
          </span>
        </div>
      </div>

      {/* Split view: fake player + sniff panel */}
      <div className="grid flex-1 grid-cols-1 gap-3 lg:grid-cols-5">
        <div className="relative flex min-h-[190px] flex-col justify-between overflow-hidden rounded-xl border border-line bg-gradient-to-br from-[#1d1734] via-[#2b1f54] to-[#171228] p-4 text-white lg:col-span-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500 px-2.5 py-0.5 text-[10.5px] font-semibold text-white">
              <span className="size-1.5 animate-pulse-dot rounded-full bg-white" />
              {t("mock.browser.live")}
            </span>
            <span className="rounded-md bg-black/35 px-2 py-0.5 font-mono text-[10.5px] text-white/80">
              FLV / HLS
            </span>
          </div>
          <div className="my-auto flex items-center justify-center">
            <div className="flex size-12 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur">
              <Play className="ml-0.5 size-5 text-white" fill="currentColor" />
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-lg bg-black/35 px-3 py-2 text-[11px] text-white/85 backdrop-blur-sm">
            <Sparkles className="size-3.5 shrink-0 text-brand-2" />
            <span className="truncate">{t("mock.browser.metaHint")}</span>
          </div>
        </div>

        <div className="flex flex-col gap-2 rounded-xl border border-line bg-panel p-3 lg:col-span-2">
          <div className="flex items-center justify-between text-xs font-semibold text-ink">
            <span>{t("mock.browser.sniffTitle")}</span>
            <span className="font-mono text-[10.5px] font-normal text-ink-3">FLV · M3U8 · MP4</span>
          </div>
          <div className="flex flex-col gap-2">
            {items.map((it) => (
              <div
                key={it.title}
                className="flex flex-col gap-1.5 rounded-lg border border-line bg-panel-2 p-2.5"
              >
                <div className="flex items-center gap-1.5">
                  {it.live && (
                    <span className="shrink-0 rounded bg-live-soft px-1.5 py-0.5 text-[10px] font-semibold text-live">
                      {t("mock.browser.live")}
                    </span>
                  )}
                  <span className="truncate text-[12px] font-medium text-ink">{it.title}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate font-mono text-[10px] text-ink-3">
                    {it.format} · {it.host}
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-brand px-2 py-0.5 text-[10.5px] font-medium text-white">
                    <Download className="size-2.5" />
                    {it.live ? t("mock.browser.rec") : t("mock.browser.dl")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Download status bar */}
      <div className="flex items-center gap-3 rounded-xl border border-line bg-panel px-3.5 py-2.5">
        <ArrowDownToLine className="size-4 shrink-0 text-brand" />
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between text-[11.5px]">
            <span className="truncate font-medium text-ink">
              {t("mock.browser.dlTask")} · {t("mock.browser.item3")}
            </span>
            <span className="tnum shrink-0 font-mono text-[11px] text-ink-3">78%</span>
          </div>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-panel-2">
            <div className="h-full w-[78%] rounded-full bg-gradient-to-r from-brand to-brand-2" />
          </div>
        </div>
        <span className="hidden shrink-0 text-[11px] text-ink-3 sm:inline">
          {t("mock.browser.dlStatus")}
        </span>
      </div>
    </div>
  );
}

function CastPreview() {
  const { t } = useI18n();
  return (
    <div className="flex h-full flex-col gap-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-line bg-panel px-4 py-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="size-2 animate-pulse-dot rounded-full bg-ok" />
            <span className="text-sm font-semibold text-ink">{t("mock.cast.title")}</span>
            <span className="rounded-full bg-ok-soft px-2 py-0.5 text-[10.5px] font-medium text-ok">
              {t("mock.cast.ready")}
            </span>
          </div>
          <div className="mt-0.5 font-mono text-[11px] text-ink-3">{t("mock.cast.device")} · DLNA</div>
        </div>
        <div className="flex items-center rounded-lg border border-line bg-panel-2 p-0.5 text-[11.5px] font-medium">
          <span className="rounded-md bg-brand px-2.5 py-1 text-white">{t("mock.cast.modeRecord")}</span>
          <span className="px-2.5 py-1 text-ink-3">{t("mock.cast.modePlay")}</span>
        </div>
      </div>

      {/* Animated diagram: Phone -> PC -> Recorder */}
      <div className="flex flex-col items-center justify-center rounded-xl border border-line bg-panel px-4 py-7">
        <div className="flex items-center gap-3 sm:gap-7">
          <div className="flex flex-col items-center gap-2">
            <div className="flex size-14 items-center justify-center rounded-2xl border border-brand-border bg-brand-soft text-brand shadow-card">
              <Smartphone className="size-6" />
            </div>
            <span className="text-xs font-medium text-ink-2">{t("mock.cast.phone")}</span>
          </div>
          <ArrowRight className="size-5 animate-pulse text-brand" />
          <div className="flex flex-col items-center gap-2">
            <div className="flex size-16 items-center justify-center rounded-2xl bg-brand text-white shadow-brand">
              <Tv className="size-7" />
            </div>
            <span className="text-xs font-semibold text-ink">{t("mock.cast.pc")}</span>
          </div>
          <ArrowRight className="size-5 animate-pulse text-brand" />
          <div className="flex flex-col items-center gap-2">
            <div className="flex size-14 items-center justify-center rounded-2xl border border-rose-500/30 bg-live-soft text-live shadow-card">
              <Radio className="size-6" />
            </div>
            <span className="text-xs font-medium text-ink-2">{t("mock.cast.rec")}</span>
          </div>
        </div>
        <p className="mt-5 max-w-md text-center text-xs text-ink-3">{t("mock.cast.hint")}</p>
      </div>

      {/* Parallel Sessions */}
      <div className="text-xs font-semibold text-ink-2">{t("mock.cast.active")}</div>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {[
          { name: t("mock.cast.s1"), plat: t("mock.cast.plat1"), dur: "00:42:18", size: "1.14 GB" },
          { name: t("mock.cast.s2"), plat: t("mock.cast.plat2"), dur: "00:18:05", size: "482 MB" },
        ].map((s) => (
          <div key={s.name} className="rounded-xl border border-line bg-panel p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="truncate text-[13px] font-semibold text-ink">{s.name}</span>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-live-soft px-2 py-0.5 text-[10px] font-semibold text-live">
                <span className="size-1.5 animate-pulse-dot rounded-full bg-live" />
                REC
              </span>
            </div>
            <div className="mt-2 flex items-center justify-between text-[11px] text-ink-3">
              <span className="rounded bg-panel-2 px-1.5 py-0.5 font-medium text-ink-2">{s.plat}</span>
              <span className="tnum font-mono">
                {s.dur} · {s.size}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MonitorsPreview() {
  const { t } = useI18n();
  const rows = [
    {
      name: t("mock.mon.r1"),
      plat: "Douyin",
      live: true,
      rec: true,
      viewers: "14,280",
      q: t("mock.mon.origin"),
    },
    {
      name: t("mock.mon.r2"),
      plat: "TikTok",
      live: true,
      rec: false,
      viewers: "3,912",
      q: "1080P",
    },
    {
      name: t("mock.mon.r3"),
      plat: "Douyin",
      live: false,
      rec: false,
      viewers: "—",
      q: t("mock.mon.origin"),
    },
  ];

  const points = "0,62 28,55 56,58 84,41 112,46 140,28 168,32 196,15 224,22 252,18 280,26 308,12 336,19 360,14";

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-sm font-semibold text-ink">{t("mock.mon.title")}</div>
          <div className="text-[11.5px] text-ink-3">{t("mock.mon.summary")}</div>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium">
          <span className="rounded-lg border border-line bg-panel px-2.5 py-1 text-ink-2">
            {t("mock.mon.check")}
          </span>
          <span className="rounded-lg bg-brand px-2.5 py-1 text-white">{t("mock.mon.add")}</span>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-xl border border-line bg-panel">
        {rows.map((r, idx) => (
          <div
            key={r.name}
            className={`flex flex-wrap items-center justify-between gap-2 px-3.5 py-3 text-[12.5px] ${
              idx > 0 ? "border-t border-line" : ""
            }`}
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <div
                className={`flex size-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${
                  r.live ? "bg-gradient-to-br from-violet-500 to-rose-500" : "bg-slate-400"
                }`}
              >
                {r.name.slice(0, 1)}
              </div>
              <div className="min-w-0">
                <div className="truncate font-semibold text-ink">{r.name}</div>
                <div className="font-mono text-[10.5px] text-ink-3">{r.plat} · {r.q}</div>
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              {r.live ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-live-soft px-2 py-0.5 text-[10.5px] font-semibold text-live">
                  <span className="size-1.5 animate-pulse-dot rounded-full bg-live" />
                  {t("mock.mon.live")}
                </span>
              ) : (
                <span className="rounded-full bg-panel-2 px-2 py-0.5 text-[10.5px] text-ink-3">
                  {t("mock.mon.offline")}
                </span>
              )}
              <span className="tnum hidden items-center gap-1 font-mono text-[11.5px] text-ink-2 sm:inline-flex">
                <Users className="size-3 text-ink-4" />
                {r.viewers}
              </span>
              {r.rec && (
                <span className="rounded-md bg-brand-soft px-2 py-0.5 text-[10.5px] font-semibold text-brand-deep">
                  {t("mock.mon.rec")}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Viewer Sparkline */}
      <div className="mt-auto rounded-xl border border-line bg-panel p-3.5">
        <div className="mb-2 flex items-center justify-between text-xs">
          <span className="font-semibold text-ink">{t("mock.mon.curve")}</span>
          <span className="tnum rounded bg-brand-soft px-2 py-0.5 font-mono text-[10.5px] font-semibold text-brand-deep">
            {t("mock.mon.peak")}
          </span>
        </div>
        <svg viewBox="0 0 360 76" className="h-[74px] w-full overflow-visible" preserveAspectRatio="none">
          <defs>
            <linearGradient id="vtm-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.32" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polygon points={`0,76 ${points} 360,76`} fill="url(#vtm-area)" />
          <polyline
            points={points}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}

function LibraryPreview() {
  const { t } = useI18n();
  const cards = [
    {
      title: t("mock.lib.c1"),
      source: t("mock.lib.fMon"),
      res: "1080×1920 · 30fps",
      codec: "H.264",
      size: "2.18 GB",
      fav: true,
      tone: "from-[#32225e] to-[#1a1330]",
    },
    {
      title: t("mock.lib.c2"),
      source: t("mock.lib.fCast"),
      res: "1080×1920 · 60fps",
      codec: "HEVC",
      size: "1.46 GB",
      fav: false,
      tone: "from-[#4b1f40] to-[#1c1328]",
    },
    {
      title: t("mock.lib.c3"),
      source: t("mock.lib.fBrowser"),
      res: "3840×2160 · 30fps",
      codec: "H.264",
      size: "4.02 GB",
      fav: true,
      tone: "from-[#1d3257] to-[#14172b]",
    },
  ];

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-sm font-semibold text-ink">{t("mock.lib.title")}</div>
          <div className="text-[11.5px] text-ink-3">{t("mock.lib.sub")}</div>
        </div>
        <div className="flex flex-wrap items-center gap-1 text-[11px] font-medium">
          {[t("mock.lib.fAll"), t("mock.lib.fMon"), t("mock.lib.fCast"), t("mock.lib.fBrowser")].map(
            (label, i) => (
              <span
                key={label}
                className={`rounded-md px-2 py-1 ${
                  i === 0 ? "bg-brand-soft text-brand-deep" : "bg-panel text-ink-3"
                }`}
              >
                {label}
              </span>
            )
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {cards.map((c) => (
          <div key={c.title} className="overflow-hidden rounded-xl border border-line bg-panel">
            <div
              className={`relative flex h-24 flex-col justify-between bg-gradient-to-br p-2.5 text-white ${c.tone}`}
            >
              <div className="flex items-center justify-between">
                <span className="rounded bg-black/40 px-1.5 py-0.5 text-[9.5px] font-medium backdrop-blur-sm">
                  {c.source}
                </span>
                {c.fav && <Heart className="size-3.5 text-live" fill="currentColor" />}
              </div>
              <div className="flex items-center justify-between font-mono text-[10px] text-white/85">
                <span>{c.codec}</span>
                <span>{c.size}</span>
              </div>
            </div>
            <div className="p-2.5">
              <div className="truncate text-[12px] font-semibold text-ink">{c.title}</div>
              <div className="mt-0.5 font-mono text-[10px] text-ink-3">{c.res}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Capability Strip */}
      <div className="mt-auto grid grid-cols-1 gap-2 sm:grid-cols-3">
        <div className="flex items-center gap-2 rounded-xl border border-line bg-panel px-3 py-2.5 text-xs font-medium text-ink-2">
          <Cpu className="size-4 shrink-0 text-brand" />
          <span className="truncate">{t("mock.lib.transcode")}</span>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-line bg-panel px-3 py-2.5 text-xs font-medium text-ink-2">
          <CheckCircle2 className="size-4 shrink-0 text-ok" />
          <span className="truncate">{t("mock.lib.hevcHint")}</span>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-line bg-panel px-3 py-2.5 text-xs font-medium text-ink-2">
          <FileSpreadsheet className="size-4 shrink-0 text-info" />
          <span className="truncate">{t("mock.lib.danmu")}</span>
        </div>
      </div>
    </div>
  );
}
