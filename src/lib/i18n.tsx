import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Lang = "zh-CN" | "en";

const STORAGE_KEY = "vtm-web-lang";

/**
 * Resolve default language strictly from browser preference:
 * - Match `zh*` -> zh-CN
 * - Match `en*` -> en
 * - Any unmatched language -> default to en
 */
export function detectBrowserLang(): Lang {
  if (typeof navigator === "undefined") return "en";
  const candidates =
    Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language || ""];

  for (const raw of candidates) {
    const code = String(raw || "").trim().toLowerCase();
    if (!code) continue;
    if (code === "zh" || code.startsWith("zh-")) return "zh-CN";
    if (code === "en" || code.startsWith("en-")) return "en";
  }

  return "en";
}

function getPathLang(): Lang | null {
  if (typeof window === "undefined") return null;
  const p = window.location.pathname.toLowerCase();
  if (p === "/zh" || p.startsWith("/zh/")) return "zh-CN";
  if (p === "/en" || p.startsWith("/en/")) return "en";
  return null;
}

function getClientLang(): Lang {
  const pathLang = getPathLang();
  if (pathLang) return pathLang;
  if (typeof window !== "undefined") {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "zh-CN" || saved === "en") return saved;
    } catch {
      /* ignore */
    }
  }
  return detectBrowserLang();
}

type Dict = Record<string, string>;

const zh: Dict = {
  "meta.title": "视频时光机 Video Time Machine — 跨平台直播录制、投屏与视频嗅探桌面端",
  "meta.desc":
    "内置时光浏览器嗅探下载、局域网 DLNA 手机投屏录制、抖音/TikTok 开播监控与无损录制、本地媒体库与弹幕数据采集、GPU 硬件转码与 HEVC 兼容播放。",

  "brand.name": "视频时光机",
  "brand.en": "Video Time Machine",

  "nav.features": "核心功能",
  "nav.showcase": "界面预览",
  "nav.download": "下载",
  "nav.faq": "常见问题",
  "nav.release": "更新日志",
  "nav.themeLight": "切换到浅色模式",
  "nav.themeDark": "切换到深色模式",
  "nav.menuOpen": "打开菜单",
  "nav.menuClose": "关闭菜单",

  "hero.badge": "最新版本 v{version} · 支持 Windows / macOS / Linux",
  "hero.titleLine1": "让每一场直播与视频",
  "hero.titleLine2": "都值得被留存",
  "hero.subtitle":
    "专为内容创作者与存档用户打造的跨平台桌面端：集「时光浏览器」视频嗅探下载、局域网 DLNA 手机投屏录制、直播间开播监控与无损录制、弹幕数据采集及 GPU 硬件转码于一体。",
  "hero.ctaDownload": "下载 {os}",
  "hero.ctaAllPlatforms": "查看全部平台",
  "hero.metaBuiltIn": "内置静态 FFmpeg，开箱即用",
  "hero.metaLossless": "无损直录（-c copy），低 CPU 占用",
  "hero.metaUpdater": "签名自动更新 · 数据本地存储",
  "hero.detected": "已自动识别您的系统：{os}（{format} · {size}）",
  "hero.detectedNoSize": "已自动识别您的系统：{os}（{format}）",

  "mock.windowTitle": "视频时光机",
  "mock.workspace": "工作台",
  "mock.settings": "设置",
  "mock.nav.browser": "时光浏览器",
  "mock.nav.cast": "投屏录制",
  "mock.nav.monitors": "开播监控",
  "mock.nav.library": "媒体库",
  "mock.storage": "录制占用",
  "mock.free": "磁盘可用",

  "mock.browser.tab1": "直播回放页",
  "mock.browser.tab2": "视频合集",
  "mock.browser.sniffTitle": "视频嗅探",
  "mock.browser.found": "已捕获 3 条",
  "mock.browser.item1": "2026 春季新品发布全程",
  "mock.browser.item2": "晚间穿搭专场直播流",
  "mock.browser.item3": "产品开箱评测 4K",
  "mock.browser.live": "直播",
  "mock.browser.dl": "下载",
  "mock.browser.rec": "录制",
  "mock.browser.metaHint": "自动写入作者、平台与源链接元数据 + .info.json",
  "mock.browser.dlTask": "下载任务",
  "mock.browser.dlStatus": "原画 MP4 · 写入元数据中",

  "mock.cast.title": "DLNA 投屏接收",
  "mock.cast.ready": "已就绪 · 局域网可见",
  "mock.cast.device": "设备名称：视频时光机",
  "mock.cast.modeRecord": "自动录制",
  "mock.cast.modePlay": "仅播放",
  "mock.cast.phone": "手机直播",
  "mock.cast.pc": "本机接收",
  "mock.cast.rec": "自动录制",
  "mock.cast.active": "正在接收投屏（2 路并行）",
  "mock.cast.s1": "设计师工作室直播间",
  "mock.cast.s2": "数码测评现场",
  "mock.cast.plat1": "微信视频号",
  "mock.cast.plat2": "抖音",
  "mock.cast.hint": "支持多台手机同时投屏，自动识别平台并防重复开录",

  "mock.mon.title": "开播监控",
  "mock.mon.summary": "共 4 个监控 · 当前 2 个直播中",
  "mock.mon.check": "立即检测",
  "mock.mon.add": "添加监控",
  "mock.mon.r1": "晚风穿搭实验室",
  "mock.mon.r2": "极客数码测评",
  "mock.mon.r3": "山野咖啡手冲",
  "mock.mon.live": "直播中",
  "mock.mon.offline": "未开播",
  "mock.mon.rec": "录制中",
  "mock.mon.origin": "原画",
  "mock.mon.viewers": "在线",
  "mock.mon.auto": "自动录制",
  "mock.mon.curve": "实时在线人数曲线",
  "mock.mon.peak": "峰值 18,420",

  "mock.lib.title": "媒体库",
  "mock.lib.sub": "默认保留 7 天 · 收藏永不自动删除",
  "mock.lib.fAll": "全部",
  "mock.lib.fMon": "监控录屏",
  "mock.lib.fCast": "投屏录屏",
  "mock.lib.fBrowser": "浏览器下载",
  "mock.lib.c1": "晚风穿搭实验室_1221",
  "mock.lib.c2": "设计师工作室直播_1220",
  "mock.lib.c3": "新品发布全程_4K",
  "mock.lib.hevcHint": "HEVC 兼容播放",
  "mock.lib.transcode": "硬件转码",
  "mock.lib.fav": "已收藏",
  "mock.lib.danmu": "弹幕导出 Excel",

  "platforms.label": "覆盖主流直播与视频平台，支持投屏识别、浏览器嗅探与监控录制",

  "features.eyebrow": "CORE CAPABILITIES",
  "features.title": "从发现、录制到整理，一站式工作流",
  "features.desc":
    "基于 Tauri v2 + Rust 内核构建，兼顾轻量体积与高性能流媒体处理，所有录制与数据默认保存在您的本地设备。",

  "f1.tag": "浏览器嗅探",
  "f1.title": "时光浏览器",
  "f1.desc":
    "内置多标签浏览器与收藏栏，播放页面即可自动嗅探 FLV / HLS / DASH / MP4 及无扩展名直播流；支持原画下载、格式转换（MP4 / MKV / MP3 / M4A）与直播录制。",
  "f1.b1": "自动提取作者、平台与源链接并写入元数据",
  "f1.b2": "同目录生成 .info.json，下载完成自动入库",
  "f1.b3": "防重复嗅探，支持搜索、重新嗅探与在线预览",

  "f2.tag": "免 Root / 免抓包",
  "f2.title": "DLNA 手机投屏录制",
  "f2.desc":
    "将电脑伪装为局域网 DLNA 电视，手机打开微信视频号、抖音等直播点击投屏即可自动开录，支持多台手机并行接收与平台自动识别。",
  "f2.b1": "自动录制 / 仅播放双模式随时切换",
  "f2.b2": "检测到同房间重复投屏时弹窗二次确认",
  "f2.b3": "独立置顶播放窗口，最小化主窗口仍可观看",

  "f3.tag": "全天候值守",
  "f3.title": "开播监控与无损录制",
  "f3.desc":
    "支持抖音与 TikTok 直播间监控，检测到开播即按预设画质自动开录；采用 FFmpeg -c copy 直录不重编码，几乎不占 CPU，断流自动重连无损续录。",
  "f3.b1": "MP4 / M3U8 双格式，标清到原画四档自动降级",
  "f3.b2": "MP4 分段写入后无损 concat，防断流损坏文件",
  "f3.b3": "支持开播 / 下播 / 到期 Webhook 通知",

  "f4.tag": "内容存档",
  "f4.title": "媒体库与弹幕数据采集",
  "f4.desc":
    "按来源（监控 / 投屏 / 浏览器）统一管理所有视频，自动探测分辨率、帧率、编码与码率；录制和观看期间直连采集在线人数与公屏弹幕。",
  "f4.b1": "回看场次在线人数曲线（峰值 / 均值 / 累计）",
  "f4.b2": "弹幕关键词检索，一键导出 Excel 表格",
  "f4.b3": "自定义保留天数，收藏录像永久保留不清理",

  "f5.tag": "显卡加速",
  "f5.title": "GPU 转码与 HEVC 兼容播放",
  "f5.desc":
    "支持 H.264 / H.265 互转与 1080P / 720P / 540P 竖横屏档位或保持源分辨率。实机试编 NVENC / QSV / AMF / VideoToolbox，失败自动回退 CPU。",
  "f5.b1": "无 HEVC 扩展也能一键转为 H.264 播放",
  "f5.b2": "远程 HEVC 直链自动转换并按地址本地缓存",
  "f5.b3": "H.265 输出附带 hvc1 标签，兼容 Apple / Win",

  "f6.tag": "轻量可靠",
  "f6.title": "悬浮多开与自动更新",
  "f6.desc":
    "搜索或监控列表点「观看」即可弹出可拖动、可缩放、可多开的悬浮播放器；应用内置签名校验自动更新，更新前自动备份设置与录像索引。",
  "f6.b1": "深浅色主题 + 中英文双语界面",
  "f6.b2": "关闭主窗口可缩到托盘，后台录制不中断",
  "f6.b3": "支持 Windows / macOS / Linux 三端安装包",

  "workflow.eyebrow": "HOW IT WORKS",
  "workflow.title": "三步开始留存精彩瞬间",
  "workflow.s1.title": "安装并打开桌面端",
  "workflow.s1.desc": "下载对应系统的安装包，已内置静态 FFmpeg，无需额外配置环境即可直接启动。",
  "workflow.s2.title": "选择你的获取方式",
  "workflow.s2.desc": "在时光浏览器嗅探下载、用手机局域网投屏开录，或在开播监控添加抖音/TikTok 主播。",
  "workflow.s3.title": "归档、回看与转码",
  "workflow.s3.desc": "文件自动进入媒体库，随时回放画面、查看在线人数曲线、导出弹幕或显卡加速转码。",

  "specs.eyebrow": "PLATFORM SPECS",
  "specs.title": "三端平台规格与差异对比",
  "specs.desc": "统一基于 Tauri v2 与 Rust 内核，针对各操作系统原生适配硬件编码、渲染内核与更新方式。",
  "specs.caption": "Video Time Machine Windows、macOS、Linux 三端平台技术规格对比表",
  "specs.col.item": "规格项",
  "specs.row.os": "系统要求",
  "specs.row.webview": "渲染内核",
  "specs.row.saveDir": "默认录像目录",
  "specs.row.gpu": "硬件转码编码器",
  "specs.row.ffmpeg": "FFmpeg 依赖",
  "specs.row.installer": "安装包格式",
  "specs.row.updater": "自动更新包",
  "specs.bundled": "已内置静态 FFmpeg",
  "specs.bundledMac": "已内置（自动回退 PATH）",
  "specs.systemFfmpeg": "使用系统 FFmpeg",

  "download.eyebrow": "DOWNLOAD",
  "download.title": "下载视频时光机",
  "download.desc":
    "安装包托管于高速 CDN，并直接从官方更新清单实时同步最新版本信息。",
  "download.liveBadge": "已同步最新清单",
  "download.fallbackBadge": "当前显示版本",
  "download.version": "版本 v{version}",
  "download.updated": "发布于 {date}",
  "download.recommended": "推荐",
  "download.primaryBtn": "立即下载",
  "download.size": "约 {size} MB",
  "download.win.title": "Windows",
  "download.win.req": "Windows 10 / 11（64 位）· 需 WebView2",
  "download.win.note": "内置 FFmpeg，安装后即可使用；支持应用内无感自动更新。",
  "download.mac.title": "macOS",
  "download.mac.req": "macOS 11 Big Sur 及以上 · Apple Silicon / Intel",
  "download.mac.note":
    "首次打开如提示「无法验证开发者」，请前往「系统设置 → 隐私与安全性」点击「仍要打开」；后续应用内更新无需再次放行。",
  "download.linux.title": "Linux",
  "download.linux.req": "x86_64 · 支持 AppImage / .deb / .rpm",
  "download.linux.note": "AppImage 支持应用内自更新；deb / rpm 适合 Debian、Ubuntu、Fedora 等发行版安装。",
  "download.sigNote": "所有更新包均使用 minisign 公钥验签，安装前自动备份您的配置与录像索引。",

  "release.eyebrow": "WHAT'S NEW",
  "release.title": "最新版本更新日志",
  "release.badge": "v{version}",
  "release.date": "发布日期：{date}",
  "release.noteEnFallback": "以下更新说明同步自官方发布清单：",

  "faq.eyebrow": "FAQ",
  "faq.title": "常见问题",
  "faq.q1": "是否需要自己安装 FFmpeg？",
  "faq.a1":
    "不需要。Windows、macOS 等发布包已内置静态 FFmpeg / ffprobe，开箱即用。如果您有自己的版本，也可以在「设置 → 录制与存储」填写自定义路径进行覆盖。",
  "faq.q2": "macOS 首次打开提示「已损坏」或「无法验证开发者」怎么办？",
  "faq.a2":
    "由于目前使用 ad-hoc 签名，首次安装后请到「系统设置 → 隐私与安全性」下拉点击「仍要打开」。之后的客户端内自动更新不需要再次手动放行。",
  "faq.q3": "Windows 没有安装 HEVC 视频扩展，看 H.265 视频只有声音怎么办？",
  "faq.a3":
    "从 v1.9.1 起，应用会自动检测当前系统是否能解码 HEVC / H.265。无论本地录像还是时光浏览器嗅探到的直链，都可以一键转为 H.264 后兼容播放，保留原始分辨率与音质。",
  "faq.q4": "投屏录制需要手机和电脑在同一个网络吗？",
  "faq.a4":
    "是的。投屏基于局域网 DLNA 协议，请确保手机与电脑连接在同一个 Wi-Fi / 局域网（关闭路由器 AP 隔离），并在手机直播页面选择设备「视频时光机」即可自动开始。",
  "faq.q5": "我的录像、弹幕和 Cookie 数据保存在哪里？",
  "faq.a5":
    "所有数据都仅保存在您的本地设备：录像文件在您指定的保存目录（Windows 默认 文档/VideoTimeMachine，macOS 默认 ~/Movies/VideoTimeMachine），配置与索引在应用配置目录。",
  "faq.q6": "如何更新到新版本？",
  "faq.a6":
    "桌面端内置自动更新：启动约 15 秒后会自动检查，之后每天 09:00 定时检测，也可以在「设置 → 关于与更新」手动点击检查更新。正在录制或转码时会延后安装，不会打断任务。",

  "footer.desc":
    "跨平台直播监控、投屏录制、视频嗅探与媒体库管理桌面应用。",
  "footer.links": "页面导航",
  "footer.downloads": "下载平台",
  "footer.disclaimer":
    "本工具仅用于个人学习与内容存档，请遵守各平台规则与相关法律法规。",
  "footer.copyright": "© {year} Video Time Machine. 保留所有权利。",
};

const en: Dict = {
  "meta.title": "Video Time Machine — Cross-Platform Live Recorder, Cast Capture & Video Sniffer",
  "meta.desc":
    "Desktop app with built-in Time Browser video sniffer, LAN DLNA cast recording, Douyin & TikTok live monitoring, lossless recording, danmu analytics, GPU transcoding, and HEVC compatibility playback.",

  "brand.name": "Video Time Machine",
  "brand.en": "视频时光机",

  "nav.features": "Features",
  "nav.showcase": "Preview",
  "nav.download": "Download",
  "nav.faq": "FAQ",
  "nav.release": "Release Notes",
  "nav.themeLight": "Switch to light mode",
  "nav.themeDark": "Switch to dark mode",
  "nav.menuOpen": "Open menu",
  "nav.menuClose": "Close menu",

  "hero.badge": "Latest v{version} · Windows / macOS / Linux",
  "hero.titleLine1": "Keep every live stream",
  "hero.titleLine2": "and video worth saving",
  "hero.subtitle":
    "A sleek cross-platform desktop suite combining Time Browser stream sniffing & download, LAN DLNA phone cast recording, live room monitoring with lossless capture, danmu analytics, and GPU-accelerated transcoding.",
  "hero.ctaDownload": "Download for {os}",
  "hero.ctaAllPlatforms": "All platforms",
  "hero.metaBuiltIn": "Bundled static FFmpeg — ready out of the box",
  "hero.metaLossless": "Lossless stream copy (-c copy), minimal CPU",
  "hero.metaUpdater": "Signed auto-updates · 100% local storage",
  "hero.detected": "Detected your system: {os} ({format} · {size})",
  "hero.detectedNoSize": "Detected your system: {os} ({format})",

  "mock.windowTitle": "Video Time Machine",
  "mock.workspace": "Workspace",
  "mock.settings": "Settings",
  "mock.nav.browser": "Time Browser",
  "mock.nav.cast": "Cast Recording",
  "mock.nav.monitors": "Live Monitors",
  "mock.nav.library": "Library",
  "mock.storage": "Recordings",
  "mock.free": "Disk free",

  "mock.browser.tab1": "Live Replay Page",
  "mock.browser.tab2": "Video Playlist",
  "mock.browser.sniffTitle": "Stream Sniffer",
  "mock.browser.found": "3 detected",
  "mock.browser.item1": "2026 Spring Launch Keynote",
  "mock.browser.item2": "Evening Studio Live Stream",
  "mock.browser.item3": "Hands-on Review 4K",
  "mock.browser.live": "LIVE",
  "mock.browser.dl": "Download",
  "mock.browser.rec": "Record",
  "mock.browser.metaHint": "Embeds author, platform & source URL metadata + .info.json",
  "mock.browser.dlTask": "Downloads",
  "mock.browser.dlStatus": "Original MP4 · Writing metadata",

  "mock.cast.title": "DLNA Cast Receiver",
  "mock.cast.ready": "Ready · Visible on LAN",
  "mock.cast.device": "Device: VideoTimeMachine",
  "mock.cast.modeRecord": "Auto Record",
  "mock.cast.modePlay": "Play Only",
  "mock.cast.phone": "Phone Live",
  "mock.cast.pc": "This PC",
  "mock.cast.rec": "Auto Record",
  "mock.cast.active": "Receiving casts (2 parallel)",
  "mock.cast.s1": "Design Studio Live",
  "mock.cast.s2": "Tech Review Session",
  "mock.cast.plat1": "WeChat Channels",
  "mock.cast.plat2": "Douyin",
  "mock.cast.hint": "Receive from multiple phones simultaneously with duplicate detection",

  "mock.mon.title": "Live Monitors",
  "mock.mon.summary": "4 monitors · 2 live now",
  "mock.mon.check": "Check now",
  "mock.mon.add": "Add monitor",
  "mock.mon.r1": "Evening Style Lab",
  "mock.mon.r2": "Geek Tech Reviews",
  "mock.mon.r3": "Pour-Over Coffee Cam",
  "mock.mon.live": "Live",
  "mock.mon.offline": "Offline",
  "mock.mon.rec": "Recording",
  "mock.mon.origin": "Original",
  "mock.mon.viewers": "Viewers",
  "mock.mon.auto": "Auto-record",
  "mock.mon.curve": "Live viewer curve",
  "mock.mon.peak": "Peak 18,420",

  "mock.lib.title": "Library",
  "mock.lib.sub": "7-day default retention · Favorites never expire",
  "mock.lib.fAll": "All",
  "mock.lib.fMon": "Monitor",
  "mock.lib.fCast": "Cast",
  "mock.lib.fBrowser": "Browser",
  "mock.lib.c1": "EveningStyleLab_1221",
  "mock.lib.c2": "DesignStudioLive_1220",
  "mock.lib.c3": "SpringKeynote_4K",
  "mock.lib.hevcHint": "HEVC Compat",
  "mock.lib.transcode": "GPU Transcode",
  "mock.lib.fav": "Favorited",
  "mock.lib.danmu": "Export Excel",

  "platforms.label": "Supports popular live & video platforms across cast capture, browser sniffing, and monitoring",

  "features.eyebrow": "CORE CAPABILITIES",
  "features.title": "From discovery to archive in one workspace",
  "features.desc":
    "Powered by Tauri v2 and a Rust backend for a lightweight footprint and fast media pipelines. All recordings and metadata stay locally on your device.",

  "f1.tag": "Stream Sniffer",
  "f1.title": "Time Browser",
  "f1.desc":
    "Built-in multi-tab browser with bookmarks. Play any page to automatically detect FLV, HLS, DASH, MP4, and extensionless live streams, then download or record in one click.",
  "f1.b1": "Extracts author, platform & source URL into file metadata",
  "f1.b2": "Generates .info.json sidecars and auto-adds to Library",
  "f1.b3": "Deduplicates streams with search, re-sniff & preview",

  "f2.tag": "No Root / No Proxy",
  "f2.title": "DLNA Cast Recording",
  "f2.desc":
    "Turns your computer into a DLNA TV on your local network. Cast from WeChat Channels, Douyin, or other mobile apps and record multiple phones in parallel.",
  "f2.b1": "Switch between Auto Record and Play Only modes",
  "f2.b2": "Duplicate-stream confirmation prevents double recording",
  "f2.b3": "Always-on-top floating popup window for live viewing",

  "f3.tag": "Hands-Free Capture",
  "f3.title": "Live Monitors & Lossless Recording",
  "f3.desc":
    "Monitor Douyin and TikTok channels and start recording the moment they go live. Direct -c copy recording preserves original quality with near-zero CPU overhead.",
  "f3.b1": "MP4 & M3U8 formats with 4-tier quality fallback",
  "f3.b2": "Segmented MP4 writes concat cleanly after disconnects",
  "f3.b3": "Webhook alerts for live start, end & expiration",

  "f4.tag": "Archive & Analytics",
  "f4.title": "Media Library & Danmu Insights",
  "f4.desc":
    "Filter recordings by source (Monitor, Cast, Browser) with probed resolution, FPS, codec & bitrate. Collect live viewer counts and chat comments during capture.",
  "f4.b1": "Viewer curves with peak, average & total views",
  "f4.b2": "Searchable chat history with one-click Excel export",
  "f4.b3": "Custom retention policies; favorites are never deleted",

  "f5.tag": "Hardware Accelerated",
  "f5.title": "GPU Transcoding & HEVC Compat",
  "f5.desc":
    "Convert between H.264 and H.265 with 1080P/720P/540P portrait or landscape presets, or keep source resolution. Probes NVENC, QSV, AMF & VideoToolbox with CPU fallback.",
  "f5.b1": "One-click H.264 conversion without OS HEVC extensions",
  "f5.b2": "Remote HEVC links convert to cached local playback",
  "f5.b3": "Tags H.265 outputs with hvc1 for Apple & Windows",

  "f6.tag": "Smooth & Reliable",
  "f6.title": "Floating Players & Auto-Updates",
  "f6.desc":
    "Pop out draggable, resizable, multi-window players for live streams and casts. Built-in minisign-verified updates back up your config before installing.",
  "f6.b1": "Dark & light themes with English & Chinese UI",
  "f6.b2": "Minimize to tray without stopping background jobs",
  "f6.b3": "Native packages for Windows, macOS & Linux",

  "workflow.eyebrow": "HOW IT WORKS",
  "workflow.title": "Start archiving in three simple steps",
  "workflow.s1.title": "Install the desktop app",
  "workflow.s1.desc": "Download the installer for your OS. Static FFmpeg is bundled so you can launch immediately.",
  "workflow.s2.title": "Capture your way",
  "workflow.s2.desc": "Sniff in Time Browser, cast straight from your phone, or monitor Douyin & TikTok channels.",
  "workflow.s3.title": "Organize, analyze & convert",
  "workflow.s3.desc": "Browse everything in your Library, replay viewer curves, export danmu, or GPU-transcode.",

  "specs.eyebrow": "PLATFORM SPECS",
  "specs.title": "Cross-Platform Specs & Comparison",
  "specs.desc": "Built on a shared Tauri v2 + Rust core with native WebView engines, hardware encoders, and signed updater formats for every OS.",
  "specs.caption": "Video Time Machine technical specification comparison across Windows, macOS, and Linux",
  "specs.col.item": "Specification",
  "specs.row.os": "Minimum OS",
  "specs.row.webview": "WebView Engine",
  "specs.row.saveDir": "Default Save Folder",
  "specs.row.gpu": "GPU Transcoding",
  "specs.row.ffmpeg": "FFmpeg",
  "specs.row.installer": "Installer Format",
  "specs.row.updater": "Auto-Update Package",
  "specs.bundled": "Bundled static FFmpeg",
  "specs.bundledMac": "Bundled (falls back to PATH)",
  "specs.systemFfmpeg": "Uses system FFmpeg",

  "download.eyebrow": "DOWNLOAD",
  "download.title": "Download Video Time Machine",
  "download.desc":
    "Installers are delivered via high-speed CDN and synced live with the official updater manifest.",
  "download.liveBadge": "Synced with live manifest",
  "download.fallbackBadge": "Showing release",
  "download.version": "Version v{version}",
  "download.updated": "Released {date}",
  "download.recommended": "Recommended",
  "download.primaryBtn": "Download",
  "download.size": "~{size} MB",
  "download.win.title": "Windows",
  "download.win.req": "Windows 10 / 11 (64-bit) · WebView2 runtime",
  "download.win.note": "Includes bundled FFmpeg and seamless passive in-app auto-updates.",
  "download.mac.title": "macOS",
  "download.mac.req": "macOS 11 Big Sur or later · Apple Silicon / Intel",
  "download.mac.note":
    "On first launch, if macOS blocks the ad-hoc signed app, go to System Settings → Privacy & Security and click “Open Anyway”. Future in-app updates require no extra prompt.",
  "download.linux.title": "Linux",
  "download.linux.req": "x86_64 · AppImage / .deb / .rpm",
  "download.linux.note": "AppImage supports in-app self-updates; .deb and .rpm install cleanly on Debian, Ubuntu, Fedora, and RHEL.",
  "download.sigNote": "Update packages are verified with minisign public-key signatures, and configs are backed up automatically before installation.",

  "release.eyebrow": "WHAT'S NEW",
  "release.title": "Latest Release Notes",
  "release.badge": "v{version}",
  "release.date": "Released: {date}",
  "release.noteEnFallback": "Latest notes synced from the official release manifest:",

  "faq.eyebrow": "FAQ",
  "faq.title": "Frequently Asked Questions",
  "faq.q1": "Do I need to install FFmpeg separately?",
  "faq.a1":
    "No. Official Windows and macOS packages bundle static FFmpeg and ffprobe binaries so everything works out of the box. You can also specify a custom binary path in Settings → Recording & Storage.",
  "faq.q2": "Why does macOS ask for permission on first launch?",
  "faq.a2":
    "Builds currently use ad-hoc signing without an Apple Developer certificate. On first launch, open System Settings → Privacy & Security and click “Open Anyway”. Subsequent in-app updates work automatically without repeating this step.",
  "faq.q3": "What if H.265 / HEVC videos play audio only on Windows?",
  "faq.a3":
    "Since v1.9.1, Video Time Machine detects missing HEVC codecs automatically. Both local recordings and sniffed remote streams can be converted to H.264 in one click while keeping original resolution and untouched audio.",
  "faq.q4": "Do my phone and PC need to be on the same network for Cast Recording?",
  "faq.a4":
    "Yes. Cast Recording works over LAN using DLNA. Connect your phone and PC to the same Wi-Fi network (with AP isolation disabled) and pick “VideoTimeMachine” from your phone's Cast / TV menu.",
  "faq.q5": "Where are my recordings, danmu logs, and settings stored?",
  "faq.a5":
    "Everything stays locally on your machine: recordings go to your configured folder (default Documents/VideoTimeMachine on Windows, ~/Movies/VideoTimeMachine on macOS), and configuration lives in the standard app data directory.",
  "faq.q6": "How do updates work?",
  "faq.a6":
    "The desktop app checks for updates ~15 seconds after launch and daily at 09:00, or manually in Settings → About & Updates. Updates are deferred while recording or transcoding is active so nothing is interrupted.",

  "footer.desc":
    "Cross-platform desktop app for live monitoring, cast recording, stream sniffing, and local media management.",
  "footer.links": "Navigation",
  "footer.downloads": "Downloads",
  "footer.disclaimer":
    "Intended for personal learning and content archiving. Please respect platform terms and applicable laws.",
  "footer.copyright": "© {year} Video Time Machine. All rights reserved.",
};

const DICTS: Record<Lang, Dict> = {
  "zh-CN": zh,
  en,
};

interface I18nContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string, params?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextValue>({
  lang: "en",
  setLang: () => undefined,
  t: (k) => k,
});

export function I18nProvider({
  children,
  initialLang = "en",
  fixed = false,
}: {
  children: ReactNode;
  initialLang?: Lang;
  fixed?: boolean;
}) {
  // Start from the SSR language so hydration matches, then adopt the client preference.
  const [lang, setLangState] = useState<Lang>(initialLang);

  useEffect(() => {
    if (!fixed) setLangState(getClientLang());
  }, [fixed]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      const path = window.location.pathname.toLowerCase();
      if (path === "/zh" || path.startsWith("/zh/") || path === "/en" || path.startsWith("/en/")) {
        const nextPath = next === "zh-CN" ? "/zh" : "/en";
        window.history.replaceState(null, "", `${nextPath}${window.location.search}${window.location.hash}`);
      }
    } catch {
      /* ignore */
    }
  }, []);

  const t = useCallback(
    (key: string, params?: Record<string, string | number>) => {
      const template = DICTS[lang][key] ?? DICTS.en[key] ?? key;
      if (!params) return template;
      return template.replace(/\{(\w+)\}/g, (_, k: string) =>
        params[k] !== undefined ? String(params[k]) : `{${k}}`
      );
    },
    [lang]
  );

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = DICTS[lang]["meta.title"];
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", DICTS[lang]["meta.desc"]);
    }
    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if (ogLocale) {
      ogLocale.setAttribute("content", lang === "zh-CN" ? "zh_CN" : "en_US");
    }
    const ogLocaleAlt = document.querySelector('meta[property="og:locale:alternate"]');
    if (ogLocaleAlt) {
      ogLocaleAlt.setAttribute("content", lang === "zh-CN" ? "en_US" : "zh_CN");
    }
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}
