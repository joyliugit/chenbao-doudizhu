# 《琛宝不会斗地主》v7.1 — iOS & Android 双端安装与打包指南

本压缩包已经内置最新 **v7.1** 完整游戏（含 59 段自然普通话 MP3 语音、移动端横屏全屏自适应、筹码堆特效、长按技能速览与好友 P2P 联机），并配好了专属翡翠金色 App 图标与双端工程。

---

## 方案一：免签名、永不过期（最推荐给朋友玩！）

不需要电脑编译，也不需要 Apple 签名，**安卓和 iPhone 都能直接装到桌面变成全屏横屏 App**，且支持离线启动：

1. 把压缩包里的 `www/` 文件夹上传到任意免费静态托管（如 **Cloudflare Pages**、**Vercel** 或 **GitHub Pages**），拿到一个 `https://...` 链接。
2. **iPhone**：用 **Safari** 打开链接 → 点底部「分享」→ **「添加到主屏幕」** → 桌面就会出现带图标的《琛宝斗地主》，点开即全屏横屏。
3. **安卓**：用 **Chrome / Edge / 夸克** 打开链接 → 菜单点 **「安装应用 / 添加到主屏幕」**。

---

## 方案二：生成真正的 `.apk` 和 `.ipa` 安装包（免费云端自动打包）

无需本地安装 Android Studio 或购买 Mac / 99 美元开发者账号：

1. 在 GitHub 新建一个仓库，把本压缩包解压后的**全部文件**（注意保留隐藏文件夹 `.github/workflows/build-mobile.yml`）上传进去。
2. 打开仓库顶部的 **Actions** 页面 → 等待自动运行结束（约 3~6 分钟）。
3. 在 Artifacts 里直接下载两个安装包：
   - **安卓**：`chenbao-doudizhu-android-apk` → 解压出 `app-debug.apk` 直接发微信/QQ 给朋友安装即可（允许安装未知来源应用，永久有效）。
   - **iPhone**：`chenbao-doudizhu-ios-ipa` → 解压出 `chenbao-doudizhu-ios-unsigned.ipa`。
     - 用电脑免费工具 **Sideloadly** 或 **AltStore**（插数据线登录自己的普通 Apple ID 即可）侧载安装到手机。
     - 装完后在手机「设置 → 通用 → VPN 与设备管理」里信任自己的 Apple ID 即可打开。
     - *提示：免费个人 Apple ID 自签每 7 天需连一次 Wi-Fi/电脑刷新；如设备支持巨魔（TrollStore）则永久有效。*

---

## 方案三：本地有电脑时手动打包

```bash
npm install
npx cap add android
npx cap add ios
npm run build:assets
npx cap sync
```
- **安卓**：`npm run open:android` → Android Studio 点 `Build > Build APK(s)`。
- **iOS（需 macOS）**：`npm run open:ios` → Xcode 选中你的 Personal Team 直接 Run 到连线的 iPhone 上。

---

## 目录说明

- `www/index.html`：v7.1 完整游戏（含 PWA / WebView 全屏与离线适配，59 段 MP3 语音完整保留）
- `www/manifest.json` / `www/sw.js`：PWA 横屏全屏清单与离线缓存
- `www/icons/` & `assets/`：翡翠金色专属 App 图标（180 / 192 / 512 / 1024 px）
- `capacitor.config.json` & `package.json`：Capacitor 6 双端工程配置
- `.github/workflows/build-mobile.yml`：GitHub Actions 一键云端编译 `.apk` 与未签名 `.ipa`
