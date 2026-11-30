# 页屿（TabIsle）

本地优先的 Chrome 新标签页扩展。当前处于 Task 01 工程骨架阶段，已具备最小 MV3 页面入口、构建配置、单元测试和 Playwright 扩展测试环境。

## 环境要求

- Node.js 22 或更高版本
- npm 10 或更高版本
- Chrome 当前稳定版或其前一稳定版

## 安装依赖

```powershell
npm install
```

首次运行端到端测试时安装 Playwright 使用的 Chromium：

```powershell
npx playwright install chromium
```

## 开发与验证

```powershell
npm run typecheck
npm test
npm run build
npm run test:e2e
npm run check
```

`npm run build` 会把可加载的扩展生成到 `dist/`。

## 在 Chrome 中加载

1. 执行 `npm run build`。
2. 打开 `chrome://extensions`。
3. 开启“开发者模式”。
4. 点击“加载已解压的扩展程序”。
5. 选择项目内的 `dist/` 目录。
6. 打开新标签页，确认显示“页屿 TabIsle”。

## 当前范围

Task 01 只建立最小可运行工程和测试骨架。分类、网站管理、图标处理、整理模式、设置和数据备份从 Task 02 起按任务卡逐步实现。