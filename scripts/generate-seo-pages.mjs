import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.resolve(__dirname, "..", "dist");
const SITE_URL = "https://www.betterai.com.cn";
const VERSION = "1.9.1";
const RELEASE_DATE = "2026-12-21";
const OSS_BASE = `https://moli-static.oss-cn-hangzhou.aliyuncs.com/VTMApps/${VERSION}`;

const DOWNLOADS = {
  winExe: `${OSS_BASE}/VideoTimeMachine_${VERSION}_x64-setup.exe`,
  macArmDmg: `${OSS_BASE}/VideoTimeMachine_${VERSION}_aarch64.dmg`,
  macIntelDmg: `${OSS_BASE}/VideoTimeMachine_${VERSION}_x64.dmg`,
  linuxAppImage: `${OSS_BASE}/VideoTimeMachine_${VERSION}_amd64.AppImage`,
  linuxDeb: `${OSS_BASE}/VideoTimeMachine_${VERSION}_amd64.deb`,
  linuxRpm: `${OSS_BASE}/VideoTimeMachine_${VERSION}_x86_64.rpm`,
};

function buildJsonLd(lang) {
  const isZh = lang === "zh-CN";
  const pageUrl = isZh ? `${SITE_URL}/zh/` : lang === "en" ? `${SITE_URL}/en/` : `${SITE_URL}/`;
  const faqs = isZh
    ? [
        [
          "是否需要自己安装 FFmpeg？",
          "不需要。Windows、macOS 等发布包已内置静态 FFmpeg / ffprobe，开箱即用。如果您有自己的版本，也可以在「设置 → 录制与存储」填写自定义路径进行覆盖。",
        ],
        [
          "macOS 首次打开提示「已损坏」或「无法验证开发者」怎么办？",
          "由于目前使用 ad-hoc 签名，首次安装后请到「系统设置 → 隐私与安全性」下拉点击「仍要打开」。之后的客户端内自动更新不需要再次手动放行。",
        ],
        [
          "Windows 没有安装 HEVC 视频扩展，看 H.265 视频只有声音怎么办？",
          "从 v1.9.1 起，应用会自动检测当前系统是否能解码 HEVC / H.265。无论本地录像还是时光浏览器嗅探到的直链，都可以一键转为 H.264 后兼容播放，保留原始分辨率与音质。",
        ],
        [
          "投屏录制需要手机和电脑在同一个网络吗？",
          "是的。投屏基于局域网 DLNA 协议，请确保手机与电脑连接在同一个 Wi-Fi / 局域网（关闭路由器 AP 隔离），并在手机直播页面选择设备「视频时光机」即可自动开始。",
        ],
        [
          "我的录像、弹幕和 Cookie 数据保存在哪里？",
          "所有数据都仅保存在您的本地设备：录像文件在您指定的保存目录（Windows 默认 文档/VideoTimeMachine，macOS 默认 ~/Movies/VideoTimeMachine），配置与索引在应用配置目录。",
        ],
        [
          "如何更新到新版本？",
          "桌面端内置自动更新：启动约 15 秒后会自动检查，之后每天 09:00 定时检测，也可以在「设置 → 关于与更新」手动点击检查更新。正在录制或转码时会延后安装，不会打断任务。",
        ],
      ]
    : [
        [
          "Do I need to install FFmpeg separately?",
          "No. Official Windows and macOS packages bundle static FFmpeg and ffprobe binaries so everything works out of the box. You can also specify a custom binary path in Settings → Recording & Storage.",
        ],
        [
          "Why does macOS ask for permission on first launch?",
          "Builds currently use ad-hoc signing without an Apple Developer certificate. On first launch, open System Settings → Privacy & Security and click “Open Anyway”. Subsequent in-app updates work automatically without repeating this step.",
        ],
        [
          "What if H.265 / HEVC videos play audio only on Windows?",
          "Since v1.9.1, Video Time Machine detects missing HEVC codecs automatically. Both local recordings and sniffed remote streams can be converted to H.264 in one click while keeping original resolution and untouched audio.",
        ],
        [
          "Do my phone and PC need to be on the same network for Cast Recording?",
          "Yes. Cast Recording works over LAN using DLNA. Connect your phone and PC to the same Wi-Fi network (with AP isolation disabled) and pick “VideoTimeMachine” from your phone's Cast / TV menu.",
        ],
        [
          "Where are my recordings, danmu logs, and settings stored?",
          "Everything stays locally on your machine: recordings go to your configured folder (default Documents/VideoTimeMachine on Windows, ~/Movies/VideoTimeMachine on macOS), and configuration lives in the standard app data directory.",
        ],
        [
          "How do updates work?",
          "The desktop app checks for updates ~15 seconds after launch and daily at 09:00, or manually in Settings → About & Updates. Updates are deferred while recording or transcoding is active so nothing is interrupted.",
        ],
      ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Video Time Machine",
        alternateName: "视频时光机",
        url: `${SITE_URL}/`,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/logo.png`,
          width: 256,
          height: 256,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "Video Time Machine",
        alternateName: "视频时光机",
        inLanguage: ["en", "zh-CN"],
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#software`,
        name: isZh ? "视频时光机 Video Time Machine" : "Video Time Machine",
        alternateName: isZh ? "Video Time Machine" : "视频时光机",
        applicationCategory: "MultimediaApplication",
        operatingSystem: "Windows 10/11, macOS 11+, Linux x86_64",
        softwareVersion: VERSION,
        dateModified: RELEASE_DATE,
        datePublished: "2026-12-12",
        url: pageUrl,
        downloadUrl: DOWNLOADS.winExe,
        image: `${SITE_URL}/og-image.png`,
        screenshot: `${SITE_URL}/og-image.png`,
        isAccessibleForFree: true,
        inLanguage: isZh ? "zh-CN" : "en",
        description: isZh
          ? "跨平台桌面端应用：集时光浏览器视频嗅探下载、局域网 DLNA 手机投屏录制、抖音/TikTok 开播监控与无损录制、本地媒体库与弹幕数据采集、GPU 硬件转码及 HEVC 兼容播放于一体。"
          : "Cross-platform desktop application featuring Time Browser stream sniffing & download, LAN DLNA phone cast recording, Douyin & TikTok live monitoring with lossless capture, danmu analytics, GPU-accelerated transcoding, and HEVC compatibility playback.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
        },
        featureList: isZh
          ? [
              "时光浏览器：内置多标签浏览器，自动嗅探 FLV/HLS/DASH/MP4 与无扩展名直播流",
              "DLNA 手机投屏录制：支持多台手机同时投屏微信视频号、抖音等直播并自动录制",
              "开播监控与无损录制：FFmpeg -c copy 直录低 CPU 占用，断流自动重连无损合并",
              "媒体库与弹幕数据采集：实时在线人数曲线、弹幕搜索与一键导出 Excel",
              "GPU 硬件转码与 HEVC 兼容播放：NVENC/QSV/AMF/VideoToolbox 加速与一键转 H.264",
              "悬浮多开播放器与 minisign 签名校验自动更新",
            ]
          : [
              "Time Browser: built-in multi-tab browser sniffing FLV/HLS/DASH/MP4 and extensionless streams",
              "DLNA Cast Recording: parallel mobile cast capture from WeChat Channels, Douyin, and more",
              "Live Monitors & Lossless Recording: FFmpeg -c copy capture with disconnect recovery",
              "Media Library & Danmu Insights: viewer curves, searchable chat logs, and Excel export",
              "GPU Transcoding & HEVC Compat: NVENC/QSV/AMF/VideoToolbox and one-click H.264 playback",
              "Floating multi-window players and minisign-verified in-app auto-updates",
            ],
        releaseNotes: isZh
          ? "v1.9.1：新增 HEVC / H.265 视频兼容播放（本地录像与远程嗅探直链一键转 H.264）、时光浏览器解码失败提示、修复抖音无扩展名点播直链误判为直播流。"
          : "v1.9.1: Added HEVC / H.265 compatibility playback (one-click H.264 conversion for local and remote streams), Time Browser decode failure warnings, and fixed Douyin extensionless VOD link detection.",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
      {
        "@type": "HowTo",
        name: isZh ? "三步使用视频时光机留存直播与视频" : "How to archive live streams and videos in 3 steps",
        step: isZh
          ? [
              {
                "@type": "HowToStep",
                position: 1,
                name: "安装并打开桌面端",
                text: "下载对应系统（Windows / macOS / Linux）的安装包，内置静态 FFmpeg 开箱即用。",
              },
              {
                "@type": "HowToStep",
                position: 2,
                name: "选择获取方式",
                text: "在时光浏览器嗅探下载、用手机局域网 DLNA 投屏开录，或在开播监控添加抖音/TikTok 主播。",
              },
              {
                "@type": "HowToStep",
                position: 3,
                name: "归档、回看与转码",
                text: "文件自动进入媒体库，支持回放、查看在线人数曲线、导出弹幕 Excel 或 GPU 硬件转码。",
              },
            ]
          : [
              {
                "@type": "HowToStep",
                position: 1,
                name: "Install the desktop app",
                text: "Download the installer for Windows, macOS, or Linux. Static FFmpeg is bundled so you can launch immediately.",
              },
              {
                "@type": "HowToStep",
                position: 2,
                name: "Capture your way",
                text: "Sniff streams in Time Browser, cast from your phone over LAN DLNA, or monitor Douyin and TikTok live rooms.",
              },
              {
                "@type": "HowToStep",
                position: 3,
                name: "Organize, analyze & convert",
                text: "Browse recordings in your Library, inspect viewer curves, export danmu to Excel, or transcode with GPU acceleration.",
              },
            ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: {
            "@type": "Answer",
            text: a,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE_URL}/`,
          },
          ...(lang !== "root"
            ? [
                {
                  "@type": "ListItem",
                  position: 2,
                  name: isZh ? "简体中文" : "English",
                  item: pageUrl,
                },
              ]
            : []),
        ],
      },
    ],
  };
}

/**
 * Clean semantic HTML injected inside <div id="root"> so non-JS search crawlers
 * and AI answer engines (GPTBot, ClaudeBot, PerplexityBot, BaiduSpider, etc.)
 * read complete, structured content immediately; replaced seamlessly by React on boot.
 */
function buildStaticFallbackHtml(lang) {
  const isZh = lang === "zh-CN";
  if (isZh) {
    return `<main style="max-width:960px;margin:0 auto;padding:48px 24px;font-family:-apple-system,BlinkMacSystemFont,'PingFang SC','Microsoft YaHei',sans-serif;line-height:1.6">
  <header>
    <h1>视频时光机 Video Time Machine — 让每一场直播与视频都值得被留存</h1>
    <p>最新版本 v${VERSION}（${RELEASE_DATE}）· 支持 Windows 10/11、macOS 11+（Apple Silicon / Intel）、Linux（x86_64）。基于 Tauri v2 + Rust 内核构建，内置静态 FFmpeg，所有录像与数据均保存在本地设备。</p>
  </header>
  <section>
    <h2>核心功能</h2>
    <ul>
      <li><strong>时光浏览器（视频嗅探与下载）</strong>：内置多标签浏览器，自动嗅探 FLV / HLS / DASH / MP4 及无扩展名直播流，自动提取作者、平台与源链接并写入元数据与 .info.json，支持 MP4/MKV/MP3/M4A 下载与直播录制。</li>
      <li><strong>DLNA 手机投屏录制</strong>：将电脑伪装为局域网 DLNA 电视，支持多台手机同时投屏微信视频号、抖音等直播并自动录制，支持重复投屏确认与独立置顶播放窗口。</li>
      <li><strong>开播监控与无损录制</strong>：支持抖音与 TikTok 直播间监控，FFmpeg -c copy 无损直录不重编码，断流自动重连无损合并，支持 Webhook 通知。</li>
      <li><strong>媒体库与弹幕数据采集</strong>：按来源统一管理，自动探测分辨率、帧率、编码与码率；采集在线人数曲线与公屏弹幕并支持导出 Excel。</li>
      <li><strong>GPU 硬件转码与 HEVC 兼容播放</strong>：支持 H.264 / H.265 互转与 NVENC / QSV / AMF / VideoToolbox 硬件加速，无 HEVC 视频扩展也能一键转 H.264 播放。</li>
    </ul>
  </section>
  <section>
    <h2>官方下载地址（v${VERSION}）</h2>
    <ul>
      <li><a href="${DOWNLOADS.winExe}">Windows x64 安装包 (.exe, ~59.8 MB)</a></li>
      <li><a href="${DOWNLOADS.macArmDmg}">macOS Apple Silicon 安装包 (.dmg, ~58.7 MB)</a></li>
      <li><a href="${DOWNLOADS.macIntelDmg}">macOS Intel 安装包 (.dmg, ~69.4 MB)</a></li>
      <li><a href="${DOWNLOADS.linuxAppImage}">Linux AppImage (x86_64, ~131.6 MB)</a></li>
      <li><a href="${DOWNLOADS.linuxDeb}">Linux Debian / Ubuntu (.deb, ~62.4 MB)</a></li>
      <li><a href="${DOWNLOADS.linuxRpm}">Linux Fedora / RHEL (.rpm, ~62.4 MB)</a></li>
    </ul>
  </section>
  <section>
    <h2>三端平台规格对比</h2>
    <table>
      <thead><tr><th>规格项</th><th>Windows</th><th>macOS</th><th>Linux</th></tr></thead>
      <tbody>
        <tr><th>系统要求</th><td>Windows 10 / 11 (x64)</td><td>macOS 11+ (arm64 / x64)</td><td>x86_64 Desktop</td></tr>
        <tr><th>渲染内核</th><td>WebView2</td><td>WKWebView</td><td>WebKitGTK 4.1</td></tr>
        <tr><th>硬件转码</th><td>NVENC / QSV / AMF + CPU</td><td>VideoToolbox + CPU</td><td>CPU / System FFmpeg</td></tr>
        <tr><th>FFmpeg</th><td>已内置静态 FFmpeg</td><td>已内置（自动回退 PATH）</td><td>使用系统 FFmpeg</td></tr>
      </tbody>
    </table>
  </section>
  <nav><a href="/zh/">简体中文</a> · <a href="/en/">English</a> · <a href="/llms.txt">llms.txt</a></nav>
</main>`;
  }

  return `<main style="max-width:960px;margin:0 auto;padding:48px 24px;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;line-height:1.6">
  <header>
    <h1>Video Time Machine — Keep Every Live Stream and Video Worth Saving</h1>
    <p>Latest v${VERSION} (${RELEASE_DATE}) · Available for Windows 10/11 (x64), macOS 11+ (Apple Silicon &amp; Intel), and Linux (x86_64). Built with Tauri v2, Rust, and bundled static FFmpeg. 100% local storage.</p>
  </header>
  <section>
    <h2>Core Capabilities</h2>
    <ul>
      <li><strong>Time Browser (Stream Sniffer)</strong>: Multi-tab built-in browser that detects FLV, HLS/M3U8, DASH, MP4, and extensionless live streams. Downloads or records with embedded metadata and .info.json sidecars.</li>
      <li><strong>DLNA Cast Recording</strong>: Turns your PC into a LAN DLNA receiver for parallel phone casting from WeChat Channels, Douyin, and more, with Auto Record and Play Only modes.</li>
      <li><strong>Live Monitors &amp; Lossless Recording</strong>: Monitors Douyin and TikTok live rooms and records losslessly via FFmpeg -c copy with automatic disconnect recovery and Webhook alerts.</li>
      <li><strong>Media Library &amp; Danmu Insights</strong>: Source filters (Monitor, Cast, Browser), probed resolution/FPS/codec/bitrate, viewer count curves, searchable chat logs, and Excel export.</li>
      <li><strong>GPU Transcoding &amp; HEVC Compat</strong>: H.264/H.265 conversion using NVENC, QSV, AMF, and VideoToolbox with CPU fallback, plus one-click H.264 compatibility playback for HEVC videos.</li>
    </ul>
  </section>
  <section>
    <h2>Official Downloads (v${VERSION})</h2>
    <ul>
      <li><a href="${DOWNLOADS.winExe}">Windows x64 Installer (.exe, ~59.8 MB)</a></li>
      <li><a href="${DOWNLOADS.macArmDmg}">macOS Apple Silicon Installer (.dmg, ~58.7 MB)</a></li>
      <li><a href="${DOWNLOADS.macIntelDmg}">macOS Intel Installer (.dmg, ~69.4 MB)</a></li>
      <li><a href="${DOWNLOADS.linuxAppImage}">Linux AppImage (x86_64, ~131.6 MB)</a></li>
      <li><a href="${DOWNLOADS.linuxDeb}">Linux Debian / Ubuntu (.deb, ~62.4 MB)</a></li>
      <li><a href="${DOWNLOADS.linuxRpm}">Linux Fedora / RHEL (.rpm, ~62.4 MB)</a></li>
    </ul>
  </section>
  <section>
    <h2>Cross-Platform Specs</h2>
    <table>
      <thead><tr><th>Specification</th><th>Windows</th><th>macOS</th><th>Linux</th></tr></thead>
      <tbody>
        <tr><th>Minimum OS</th><td>Windows 10 / 11 (x64)</td><td>macOS 11+ (arm64 / x64)</td><td>x86_64 Desktop</td></tr>
        <tr><th>WebView Engine</th><td>WebView2</td><td>WKWebView</td><td>WebKitGTK 4.1</td></tr>
        <tr><th>GPU Transcoding</th><td>NVENC / QSV / AMF + CPU</td><td>VideoToolbox + CPU</td><td>CPU / System FFmpeg</td></tr>
        <tr><th>FFmpeg</th><td>Bundled static FFmpeg</td><td>Bundled (fallback to PATH)</td><td>Uses system FFmpeg</td></tr>
      </tbody>
    </table>
  </section>
  <nav><a href="/en/">English</a> · <a href="/zh/">简体中文</a> · <a href="/llms.txt">llms.txt</a></nav>
</main>`;
}

function renderPage(template, lang) {
  const isZh = lang === "zh-CN";
  const canonical = isZh ? `${SITE_URL}/zh/` : lang === "en" ? `${SITE_URL}/en/` : `${SITE_URL}/`;
  const title = isZh
    ? "视频时光机 Video Time Machine — 跨平台直播录制、投屏与视频嗅探桌面端"
    : "Video Time Machine — Cross-Platform Live Stream Recorder &amp; Media Archiver";
  const desc = isZh
    ? "内置时光浏览器嗅探下载、局域网 DLNA 手机投屏录制、抖音/TikTok 开播监控与无损录制、本地媒体库与弹幕数据采集、GPU 硬件转码与 HEVC 兼容播放，支持 Windows、macOS、Linux。"
    : "Desktop app for live stream monitoring, lossless recording, LAN DLNA cast capture, browser video sniffing, danmu analytics, GPU transcoding, and HEVC playback on Windows, macOS, and Linux.";
  const ogTitle = isZh
    ? "视频时光机 Video Time Machine — 直播录制、投屏与视频嗅探桌面端"
    : "Video Time Machine — Live Stream Recorder, Cast Capture &amp; Video Sniffer";
  const ogLocale = isZh ? "zh_CN" : "en_US";
  const ogLocaleAlt = isZh ? "en_US" : "zh_CN";
  const htmlLang = isZh ? "zh-CN" : "en";

  const jsonLdScript = `<script type="application/ld+json">${JSON.stringify(buildJsonLd(lang))}</script>`;
  const fallbackHtml = buildStaticFallbackHtml(lang);

  let html = template;
  html = html.replace(/<html lang="[^"]*"/, `<html lang="${htmlLang}"`);
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${title}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${desc}" />`
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${canonical}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${canonical}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${ogTitle}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:description" content="${desc}" />`
  );
  html = html.replace(
    /<meta property="og:locale" content="[^"]*"\s*\/>/,
    `<meta property="og:locale" content="${ogLocale}" />`
  );
  html = html.replace(
    /<meta property="og:locale:alternate" content="[^"]*"\s*\/>/,
    `<meta property="og:locale:alternate" content="${ogLocaleAlt}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${ogTitle}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:description" content="${desc}" />`
  );
  html = html.replace("</head>", `  ${jsonLdScript}\n  </head>`);
  html = html.replace('<div id="root"></div>', `<div id="root">${fallbackHtml}</div>`);
  return html;
}

const templatePath = path.join(DIST, "index.html");
const template = fs.readFileSync(templatePath, "utf8");

// Root (auto-detect language, EN default fallback)
fs.writeFileSync(templatePath, renderPage(template, "root"), "utf8");

// Dedicated English page
fs.mkdirSync(path.join(DIST, "en"), { recursive: true });
fs.writeFileSync(path.join(DIST, "en", "index.html"), renderPage(template, "en"), "utf8");

// Dedicated Chinese page
fs.mkdirSync(path.join(DIST, "zh"), { recursive: true });
fs.writeFileSync(path.join(DIST, "zh", "index.html"), renderPage(template, "zh-CN"), "utf8");

console.log("[seo] Generated dist/index.html, dist/en/index.html, dist/zh/index.html with JSON-LD & static HTML fallback.");
