import { useEffect, useMemo, useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import {
  detectVisitorOS,
  FALLBACK_RELEASE,
  fetchLatestRelease,
  getPrimaryAsset,
  type ReleaseInfo,
} from "./lib/release";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { PlatformsStrip } from "./components/PlatformsStrip";
import { FeaturesSection, WorkflowSection } from "./components/FeaturesSection";
import { SpecsSection } from "./components/SpecsSection";
import { DownloadSection } from "./components/DownloadSection";
import { ReleaseNotesSection } from "./components/ReleaseNotesSection";
import { FaqSection } from "./components/FaqSection";
import { Footer } from "./components/Footer";

export default function App() {
  const [release, setRelease] = useState<ReleaseInfo>(FALLBACK_RELEASE);
  const detectedOS = useMemo(() => detectVisitorOS(), []);
  const primaryAsset = useMemo(
    () => getPrimaryAsset(release, detectedOS),
    [release, detectedOS]
  );

  useEffect(() => {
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
