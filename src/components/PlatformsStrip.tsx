import { useI18n } from "../lib/i18n";

const SUPPORTED_PLATFORMS = [
  "Douyin / 抖音",
  "TikTok",
  "WeChat Channels / 视频号",
  "Bilibili",
  "Kuaishou / 快手",
  "Xiaohongshu / 小红书",
  "YouTube",
  "Twitch",
  "Huya / 虎牙",
  "Douyu / 斗鱼",
  "Weibo",
  "Kick",
] as const;

export function PlatformsStrip() {
  const { t } = useI18n();
  return (
    <section className="border-y border-line bg-panel py-10">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-medium tracking-wide text-ink-3">{t("platforms.label")}</p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
          {SUPPORTED_PLATFORMS.map((name) => (
            <span
              key={name}
              className="rounded-lg border border-line bg-panel px-3 py-1.5 text-xs font-medium text-ink-2"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
