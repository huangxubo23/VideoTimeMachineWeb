import { buildMetadata, LandingPage } from "@/components/LandingPage";

export const metadata = buildMetadata("en");

export default function Page() {
  return <LandingPage lang="en" />;
}
