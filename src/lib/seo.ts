// Structured data (JSON-LD) for search engines, ported from the former Vite SEO script.
export type SeoLang = "root" | "en" | "zh-CN";

export const SITE_URL = "https://www.betterai.com.cn";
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

export function buildJsonLd(lang: SeoLang) {
  const isZh = lang === "zh-CN";
  const pageUrl = isZh ? `${SITE_URL}/zh` : lang === "en" ? `${SITE_URL}/en` : `${SITE_URL}/`;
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
