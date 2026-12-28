import { buildMetadata, LandingPage } from "@/components/LandingPage";

export const metadata = buildMetadata("root");

export default function Page() {
  return <LandingPage lang="root" />;
}
