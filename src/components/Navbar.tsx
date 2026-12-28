import { useState } from "react";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { useI18n } from "../lib/i18n";
import { useTheme } from "../lib/theme";

export function Navbar({ version }: { version: string }) {
  const { lang, setLang, t } = useI18n();
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);

  const navItems = [
    { href: "#showcase", label: t("nav.showcase") },
    { href: "#features", label: t("nav.features") },
    { href: "#download", label: t("nav.download") },
    { href: "#release", label: t("nav.release") },
    { href: "#faq", label: t("nav.faq") },
  ];

  return (
    <header className="glass-nav sticky top-0 z-50 border-b border-line">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#"
          className="flex shrink-0 items-center gap-2.5 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-brand"
        >
          <img
            src="/logo.png"
            alt={t("brand.name")}
            width="32"
            height="32"
            className="size-8 rounded-[9px] shadow-brand"
          />
          <div className="flex flex-col leading-tight">
            <span className="text-[14.5px] font-semibold tracking-tight text-ink">
              {t("brand.name")}
            </span>
            <span className="font-mono text-[10px] tracking-wide text-ink-4">
              v{version}
            </span>
          </div>
        </a>

        {/* Desktop links */}
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-1.5 text-[13.5px] font-medium text-ink-2 transition-colors hover:bg-panel-2 hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          {/* Language Switcher */}
          <div
            className="flex items-center rounded-lg border border-line bg-panel-2 p-0.5 text-[12px] font-medium"
            role="group"
            aria-label="Language"
          >
            <button
              type="button"
              onClick={() => setLang("zh-CN")}
              className={`rounded-md px-2 py-1 transition-colors ${
                lang === "zh-CN"
                  ? "bg-panel text-ink shadow-card"
                  : "text-ink-3 hover:text-ink"
              }`}
              aria-pressed={lang === "zh-CN"}
            >
              中
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`rounded-md px-2 py-1 transition-colors ${
                lang === "en"
                  ? "bg-panel text-ink shadow-card"
                  : "text-ink-3 hover:text-ink"
              }`}
              aria-pressed={lang === "en"}
            >
              EN
            </button>
          </div>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? t("nav.themeLight") : t("nav.themeDark")}
            title={theme === "dark" ? t("nav.themeLight") : t("nav.themeDark")}
            className="flex size-8 items-center justify-center rounded-lg border border-line bg-panel-2 text-ink-2 transition-colors hover:border-line-2 hover:text-ink"
          >
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>

          {/* Primary Download Pill */}
          <a
            href="#download"
            className="hidden items-center gap-1.5 rounded-lg bg-brand px-3.5 py-1.5 text-[13px] font-medium text-white shadow-brand transition-colors hover:bg-brand-hover sm:inline-flex"
          >
            <Download className="size-3.5" />
            <span>{t("nav.download")}</span>
          </a>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t("nav.menuClose") : t("nav.menuOpen")}
            className="flex size-8 items-center justify-center rounded-lg border border-line bg-panel-2 text-ink-2 md:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t border-line bg-panel px-4 py-3 md:hidden">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-ink-2 hover:bg-panel-2 hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
