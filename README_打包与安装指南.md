# 《琛宝不会斗地主》v9.0 Android 安装与打包指南

本工程已精简为 **纯 Android（Capacitor 6）** 原生打包项目，支持直接通过 GitHub Actions 云端一键生成可安装 APK，或在本地 Android Studio 编译。

## 方式一：GitHub Actions 云端自动出 APK（推荐）
1. 将本压缩包解压后的全部文件上传到你的 GitHub 仓库。
2. 打开仓库顶部的 **Actions** 页面，选择 **Build Android APK (Chenbao DDZ)**，点击 **Run workflow**。
3. 等待约 3 分钟构建完成后，在最下方 **Artifacts** 处下载 `chenbao-doudizhu-android-apk`，解压后将 `.apk` 传到安卓手机直接安装即可。

## 方式二：本地命令行 / Android Studio 编译
```bash
npm install
npm run add:android
npm run sync
npm run open:android
```
在 Android Studio 中选择 **Build → Build Bundle(s) / APK(s) → Build APK(s)** 即可。
