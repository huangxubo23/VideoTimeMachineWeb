import { buildMetadata, LandingPage } from "@/components/LandingPage";

export const metadata = buildMetadata("zh-CN");

export default function Page() {
  return <LandingPage lang="zh-CN" />;
}
