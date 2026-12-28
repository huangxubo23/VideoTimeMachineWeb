"use client";

import { useEffect, useMemo, useState } from "react";
import { Analytics } from "@vercel/analytics/next";
import { I18nProvider, type Lang } from "@/lib/i18n";
import { ThemeProvider } from "@/lib/theme";
import {
  detectVisitorOS,
  FALLBACK_RELEASE,
  fetchLatestRelease,
  getPrimaryAsset,
  type DetectedOS,
  type ReleaseInfo,
} from "@/lib/release";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { PlatformsStrip } from "./PlatformsStrip";
import { FeaturesSection, WorkflowSection } from "./FeaturesSection";
import { SpecsSection } from "./SpecsSection";
import { DownloadSection } from "./DownloadSection";
import { ReleaseNotesSection } from "./ReleaseNotesSection";
import { FaqSection } from "./FaqSection";
import { Footer } from "./Footer";

function Home() {
  const [release, setRelease] = useState<ReleaseInfo>(FALLBACK_RELEASE);
  // SSR renders the Windows default; the real OS is detected after hydration.
  const [detectedOS, setDetectedOS] = useState<DetectedOS>("windows");
  const primaryAsset = useMemo(
    () => getPrimaryAsset(release, detectedOS),
    [release, detectedOS]
  );

  useEffect(() => {
    setDetectedOS(detectVisitorOS());
    const controller = new AbortController();
    fetchLatestRelease(controller.signal)
      .then(setRelease)
      .catch(() => {
        /* keep verified fallback */
      });
    return () => controller.abort();
  }, []);

  return (
    <div className="min-h-screen bg-bg text-ink">
      <Navbar version={release.version} />
      <main>
        <Hero release={release} detectedOS={detectedOS} primaryAsset={primaryAsset} />
        <PlatformsStrip />
        <FeaturesSection />
        <WorkflowSection />
        <SpecsSection />
        <DownloadSection release={release} detectedOS={detectedOS} />
        <ReleaseNotesSection release={release} />
        <FaqSection />
      </main>
      <Footer version={release.version} />
      <Analytics />
    </div>
  );
}

/**
 * @param initialLang Language used for SSR. `fixed` routes (/en, /zh) keep it;
 * the root route switches to the saved / browser language after hydration.
 */
export function HomePage({ initialLang, fixed }: { initialLang: Lang; fixed: boolean }) {
  return (
    <ThemeProvider>
      <I18nProvider initialLang={initialLang} fixed={fixed}>
        <Home />
      </I18nProvider>
    </ThemeProvider>
  );
}
