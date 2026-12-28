export type PlatformId = "windows" | "macos-arm" | "macos-intel" | "linux-appimage" | "linux-deb" | "linux-rpm";

export interface ReleaseAsset {
  id: PlatformId;
  os: "windows" | "macos" | "linux";
  archLabel: string;
  fileName: string;
  format: string;
  url: string;
  sizeMB: number | null;
  recommended?: boolean;
}

export interface ReleaseInfo {
  version: string;
  pubDate: string;
  notesZh: string;
  notesEn: string;
  source: "live" | "fallback";
  assets: ReleaseAsset[];
}

export const LATEST_JSON_URL = "https://moli-static.oss-cn-hangzhou.aliyuncs.com/VTMApps/latest.json";
const OSS_BASE = "https://moli-static.oss-cn-hangzhou.aliyuncs.com/VTMApps";

const FALLBACK_VERSION = "1.9.1";
const FALLBACK_PUB_DATE = "2026-12-21T14:15:31.410Z";

const FALLBACK_NOTES_ZH = `1. 支持 HEVC / H.265 视频的兼容播放
本机没有安装系统「HEVC 视频扩展」时，HEVC 视频以前只有声音没有画面（或直接报错）。现在会自动识别并提示，一键转为 H.264 后播放，不缩放、音频原样保留。

2. 本地录像：一键转 H.264 并自动播放
媒体库与播放窗口里遇到解不了的 HEVC 录像，直接点「转为 H.264 并播放」，转完自动切到新录像。

3. 远程 HEVC 视频流（嗅探 / 投屏）：转换为本地 H.264 后播放
从时光浏览器嗅探到的 HEVC 直链会自动转成本地临时文件再播，结果按地址缓存复用；设置页可一键清空兼容播放缓存（最多保留 8 个文件 / 2GB）。

4. 时光浏览器：页面里解不了的视频会给出提示
检测到页面视频解码失败（常见于 HEVC），提示可转为 H.264 后用播放窗口观看。

5. 修复抖音无扩展名点播直链被误判成直播流的问题
带 mime_type=video_mp4 的直链不再被反复重拉，录制与兼容播放都更稳。`;

const FALLBACK_NOTES_EN = `1. Compatibility playback for HEVC / H.265 videos
On machines without the system “HEVC Video Extensions”, HEVC videos used to play audio only (or fail). Video Time Machine now detects this automatically and lets you convert to H.264 in one click with original resolution and untouched audio.

2. Local recordings: convert to H.264 and play automatically
In the Library or floating player, click “Convert to H.264 & Play” on any undecodable HEVC recording to transcode and switch to the new file seamlessly.

3. Remote HEVC streams (Sniffer / Cast): local H.264 playback cache
Sniffed HEVC direct links can be converted to a temporary local H.264 file and cached by URL for instant replay. Clear the cache anytime in Settings (up to 8 files / 2 GB).

4. Time Browser: undecodable video detection
When an embedded video fails to decode (commonly HEVC), the browser notifies you so you can convert and watch it inside the player window.

5. Fixed Douyin extensionless VOD links misdetected as live streams
Direct URLs carrying mime_type=video_mp4 are no longer repeatedly re-fetched, making recording and compatibility playback more reliable.`;

/** Known verified sizes for v1.9.1 (in MB) */
const KNOWN_SIZES: Record<string, Record<PlatformId, number>> = {
  "1.9.1": {
    windows: 59.8,
    "macos-arm": 58.7,
    "macos-intel": 69.4,
    "linux-appimage": 131.6,
    "linux-deb": 62.4,
    "linux-rpm": 62.4,
  },
};

export function buildAssets(version: string, winUrl?: string): ReleaseAsset[] {
  const base = `${OSS_BASE}/${encodeURIComponent(version)}`;
  const sizes = KNOWN_SIZES[version];
  return [
    {
      id: "windows",
      os: "windows",
      archLabel: "x64",
      fileName: `VideoTimeMachine_${version}_x64-setup.exe`,
      format: ".exe (NSIS)",
      url: winUrl || `${base}/VideoTimeMachine_${version}_x64-setup.exe`,
      sizeMB: sizes?.windows ?? null,
      recommended: true,
    },
    {
      id: "macos-arm",
      os: "macos",
      archLabel: "Apple Silicon (arm64)",
      fileName: `VideoTimeMachine_${version}_aarch64.dmg`,
      format: ".dmg",
      url: `${base}/VideoTimeMachine_${version}_aarch64.dmg`,
      sizeMB: sizes?.["macos-arm"] ?? null,
      recommended: true,
    },
    {
      id: "macos-intel",
      os: "macos",
      archLabel: "Intel (x86_64)",
      fileName: `VideoTimeMachine_${version}_x64.dmg`,
      format: ".dmg",
      url: `${base}/VideoTimeMachine_${version}_x64.dmg`,
      sizeMB: sizes?.["macos-intel"] ?? null,
    },
    {
      id: "linux-appimage",
      os: "linux",
      archLabel: "x86_64",
      fileName: `VideoTimeMachine_${version}_amd64.AppImage`,
      format: ".AppImage",
      url: `${base}/VideoTimeMachine_${version}_amd64.AppImage`,
      sizeMB: sizes?.["linux-appimage"] ?? null,
      recommended: true,
    },
    {
      id: "linux-deb",
      os: "linux",
      archLabel: "Debian / Ubuntu",
      fileName: `VideoTimeMachine_${version}_amd64.deb`,
      format: ".deb",
      url: `${base}/VideoTimeMachine_${version}_amd64.deb`,
      sizeMB: sizes?.["linux-deb"] ?? null,
    },
    {
      id: "linux-rpm",
      os: "linux",
      archLabel: "Fedora / RHEL",
      fileName: `VideoTimeMachine_${version}_x86_64.rpm`,
      format: ".rpm",
      url: `${base}/VideoTimeMachine_${version}_x86_64.rpm`,
      sizeMB: sizes?.["linux-rpm"] ?? null,
    },
  ];
}

export const FALLBACK_RELEASE: ReleaseInfo = {
  version: FALLBACK_VERSION,
  pubDate: FALLBACK_PUB_DATE,
  notesZh: FALLBACK_NOTES_ZH,
  notesEn: FALLBACK_NOTES_EN,
  source: "fallback",
  assets: buildAssets(FALLBACK_VERSION),
};

interface ManifestJson {
  version?: string;
  notes?: string;
  pub_date?: string;
  platforms?: Record<string, { url?: string; signature?: string }>;
}

export async function fetchLatestRelease(signal?: AbortSignal): Promise<ReleaseInfo> {
  // Abort after 8s so a slow OSS response never blocks; caller keeps the fallback.
  const timeout = AbortSignal.timeout(8000);
  const res = await fetch(LATEST_JSON_URL, {
    cache: "no-store",
    signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = (await res.json()) as ManifestJson;
  const version = String(data.version || "").trim();
  if (!version || !/^\d+\.\d+\.\d+/.test(version)) {
    throw new Error("Invalid version in latest.json");
  }
  const winUrl = data.platforms?.["windows-x86_64"]?.url;
  const rawNotes = typeof data.notes === "string" && data.notes.trim() ? data.notes.trim() : FALLBACK_NOTES_ZH;
  return {
    version,
    pubDate: data.pub_date || FALLBACK_PUB_DATE,
    notesZh: rawNotes,
    notesEn: version === FALLBACK_VERSION ? FALLBACK_NOTES_EN : rawNotes,
    source: "live",
    assets: buildAssets(version, winUrl),
  };
}

export type DetectedOS = "windows" | "macos-arm" | "macos-intel" | "linux";

export function detectVisitorOS(): DetectedOS {
  if (typeof navigator === "undefined") return "windows";
  const ua = navigator.userAgent.toLowerCase();
  const plat = (navigator.platform || "").toLowerCase();

  if (plat.includes("mac") || ua.includes("macintosh") || ua.includes("mac os x")) {
    // Best-effort Apple Silicon detection
    try {
      const nav = navigator as Navigator & { userAgentData?: { architecture?: string } };
      const arch = nav.userAgentData?.architecture?.toLowerCase();
      if (arch === "x86") return "macos-intel";
      if (arch === "arm") return "macos-arm";
    } catch {
      /* ignore */
    }
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (gl && "getParameter" in gl) {
        const wgl = gl as WebGLRenderingContext;
        const dbg = wgl.getExtension("WEBGL_debug_renderer_info");
        if (dbg) {
          const renderer = String(wgl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || "").toLowerCase();
          if (renderer.includes("apple")) return "macos-arm";
          if (renderer.includes("intel") || renderer.includes("amd") || renderer.includes("radeon")) {
            return "macos-intel";
          }
        }
      }
    } catch {
      /* ignore */
    }
    return "macos-arm";
  }

  if (plat.includes("linux") || (ua.includes("linux") && !ua.includes("android"))) {
    return "linux";
  }

  return "windows";
}

export function getPrimaryAsset(release: ReleaseInfo, detected: DetectedOS): ReleaseAsset {
  const id: PlatformId = detected === "linux" ? "linux-appimage" : detected;
  return release.assets.find((a) => a.id === id) ?? release.assets[0];
}

export function formatReleaseDate(iso: string, lang: "zh-CN" | "en"): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso.slice(0, 10);
  return new Intl.DateTimeFormat(lang === "zh-CN" ? "zh-CN" : "en-US", {
    year: "numeric",
    month: lang === "zh-CN" ? "2-digit" : "short",
    day: "2-digit",
  }).format(date);
}
