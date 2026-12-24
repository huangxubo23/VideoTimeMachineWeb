# VideoTimeMachine Web

Official introduction and download website for **VideoTimeMachine (视频时光机)**.

## Features

- **Bilingual i18n (`zh-CN` / `en`)**: Automatically follows the browser's default language (`navigator.languages` / `navigator.language`) and falls back to **English** for any unmatched locale. Users can manually switch between Chinese and English anytime.
- **Smart Download Center**: Detects visitor OS & architecture (Windows x64, macOS Apple Silicon / Intel, Linux x86_64) and highlights the recommended installer.
- **Live Manifest Sync**: Fetches `https://moli-static.oss-cn-hangzhou.aliyuncs.com/VTMApps/latest.json` at runtime to stay synced with the latest desktop release version, download links, and changelog, with a verified static fallback (`v1.9.1`).
- **Interactive App Preview**: Clickable desktop workspace showcase covering Time Browser, DLNA Cast Recording, Live Monitors, and Media Library.
- **Dark & Light Theme**: Matches the desktop app's purple/obsidian design system with a toggleable light/dark theme respecting system preference.
- **Vercel Ready**: Includes `vercel.json` SPA rewrites and immutable asset caching.

## Development

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Deploy to Vercel

```bash
npx vercel --prod
```
