import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { SITE_URL } from "@/lib/seo";
import "../styles.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Video Time Machine",
  authors: [{ name: "Video Time Machine" }],
  keywords: [
    "Video Time Machine",
    "视频时光机",
    "live stream recorder",
    "DLNA cast recording",
    "video sniffer",
    "Douyin recorder",
    "TikTok live recorder",
    "直播录制",
    "投屏录制",
    "时光浏览器",
    "GPU transcoding",
    "HEVC to H.264",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  icons: { icon: "/favicon.png", apple: "/logo.png" },
  manifest: "/site.webmanifest",
  openGraph: {
    siteName: "Video Time Machine",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Video Time Machine desktop app preview for Windows, macOS, and Linux",
      },
    ],
  },
  twitter: { card: "summary_large_image", images: ["/og-image.png"] },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0c0a13",
};

// Applies the saved / system theme before first paint to avoid a flash.
const THEME_SCRIPT = `(function(){try{var s=localStorage.getItem("vtm-web-theme");var m=s==="light"||s==="dark"?s:(window.matchMedia&&window.matchMedia("(prefers-color-scheme: light)").matches?"light":"dark");document.documentElement.setAttribute("data-theme",m);var t=document.querySelector('meta[name="theme-color"]');if(t)t.setAttribute("content",m==="light"?"#f7f5fd":"#0c0a13");}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // lang / data-theme are adjusted on the client, so suppress the attribute mismatch warning.
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <link rel="preconnect" href="https://moli-static.oss-cn-hangzhou.aliyuncs.com" crossOrigin="" />
      </head>
      <body>{children}</body>
    </html>
  );
}
