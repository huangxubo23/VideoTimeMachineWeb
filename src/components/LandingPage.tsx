import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";
import { buildJsonLd, SITE_URL, type SeoLang } from "@/lib/seo";

const COPY = {
  zh: {
    title: "视频时光机 Video Time Machine — 跨平台直播录制、投屏与视频嗅探桌面端",
    ogTitle: "视频时光机 Video Time Machine — 直播录制、投屏与视频嗅探桌面端",
    desc: "内置时光浏览器嗅探下载、局域网 DLNA 手机投屏录制、抖音/TikTok 开播监控与无损录制、本地媒体库与弹幕数据采集、GPU 硬件转码与 HEVC 兼容播放，支持 Windows、macOS、Linux。",
  },
  en: {
    title: "Video Time Machine — Cross-Platform Live Stream Recorder & Media Archiver",
    ogTitle: "Video Time Machine — Live Stream Recorder, Cast Capture & Video Sniffer",
    desc: "Desktop app for live stream monitoring, lossless recording, LAN DLNA cast capture, browser video sniffing, danmu analytics, GPU transcoding, and HEVC playback on Windows, macOS, and Linux.",
  },
} as const;

const PATHS: Record<SeoLang, string> = { root: "/", en: "/en", "zh-CN": "/zh" };

export function buildMetadata(lang: SeoLang): Metadata {
  const c = lang === "zh-CN" ? COPY.zh : COPY.en;
  const path = PATHS[lang];
  return {
    title: c.title,
    description: c.desc,
    alternates: {
      canonical: path,
      languages: { "x-default": "/", en: "/en", "zh-CN": "/zh" },
    },
    openGraph: {
      url: `${SITE_URL}${path}`,
      title: c.ogTitle,
      description: c.desc,
      locale: lang === "zh-CN" ? "zh_CN" : "en_US",
      alternateLocale: lang === "zh-CN" ? "en_US" : "zh_CN",
    },
    twitter: { title: c.ogTitle, description: c.desc },
  };
}

export function LandingPage({ lang }: { lang: SeoLang }) {
  const jsonLd = JSON.stringify(buildJsonLd(lang)).replace(/</g, "\\u003c");
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      <HomePage initialLang={lang === "zh-CN" ? "zh-CN" : "en"} fixed={lang !== "root"} />
    </>
  );
}
