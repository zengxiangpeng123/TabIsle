# MVP 任务清单

> 文档状态：MVP v0.1 任务基线  
> 更新日期：2026-11-30  
> 阅读方式：先读[任务拆解总览](./01-任务拆解总览.md)理解依赖和约束，再按[任务卡](./03-任务卡.md)逐项执行

## 1. 任务索引

所有任务均为 **P0**。负责人目前统一写“开发负责人（待指定）”，分配后可逐项替换，不改变任务边界和验收标准。

| 编号 | 切片 | 任务名称 | 优先级 | 负责人 | 依赖 | 预计工时 | 主要验收编号 | 主要测试编号 |
|---|---|---|---|---|---|---:|---|---|
| Task 01 | 骨架与数据层 | 工程骨架与权威 Manifest | P0 | 开发负责人（待指定） | 无 | 3–5 h | AC-NT-01、AC-NT-02、AC-DELIVERY-01、AC-DELIVERY-02 | E2E-01、T-20 |
| Task 02 | 骨架与数据层 | 领域类型、默认状态与 Zod Schema | P0 | 开发负责人（待指定） | Task 01 | 3–5 h | AC-ST-01、AC-LK-08 | 数据模型单测 |
| Task 03 | 骨架与数据层 | 存储服务、迁移、冲突检测与撤销 | P0 | 开发负责人（待指定） | Task 02 | 5–7 h | AC-ST-05、AC-ST-06、AC-LK-04 | T-05、T-10、T-12、T-13、T-14 |
| Task 04 | 骨架与数据层 | URL、搜索 URL、ID 与图片工具 | P0 | 开发负责人（待指定） | Task 01 | 2–4 h | AC-LK-01、AC-LK-02、AC-SG-01 | T-06、URL / 搜索单测 |
| Task 05 | 分类框架 | Store、Actions 与 Effect 执行器 | P0 | 开发负责人（待指定） | Task 03、Task 04 | 5–7 h | AC-WS-04、AC-REL-02 | T-05、Store 单测 |
| Task 06 | 分类框架 | 左侧简约分类栏与设置入口 | P0 | 开发负责人（待指定） | Task 05 | 2–4 h | AC-LK-05、AC-A11Y-01 | E2E-03、T-20 |
| Task 07 | 分类框架 | 右侧单分类视图与分页滚动 | P0 | 开发负责人（待指定） | Task 06 | 6–10 h | AC-LK-05、AC-WS-05、AC-LK-11 | T-01、T-02、T-03、T-04、T-19、E2E-03 |
| Task 08 | 网站闭环 | 搜索框、搜索引擎、导航与快捷键 | P0 | 开发负责人（待指定） | Task 05 | 3–5 h | AC-SG-01、AC-SG-02、AC-SG-03、AC-LK-01 | T-07、E2E-05、搜索单测 |
| Task 09 | 网站闭环 | 网站网格、图标渲染与添加入口 | P0 | 开发负责人（待指定） | Task 07 | 3–5 h | AC-LK-01、AC-LK-07、AC-LK-11、AC-WS-05 | T-16、T-18、T-20 |
| Task 10 | 网站闭环 | 网站表单与四种图标来源 | P0 | 开发负责人（待指定） | Task 04、Task 09 | 6–8 h | AC-LK-01、AC-LK-02、AC-LK-03、AC-LK-09 | T-06、T-17、T-18、E2E-02 |
| Task 11 | 网站闭环 | 删除保护、右键菜单与分类内查找 | P0 | 开发负责人（待指定） | Task 10 | 4–6 h | AC-LK-04、AC-LK-10、AC-LK-11 | T-09、T-10、E2E-02 |
| Task 12 | 网站闭环 | 首次引导、空状态与基础主题 | P0 | 开发负责人（待指定） | Task 08、Task 09 | 2–4 h | AC-ON-01、AC-ON-02、AC-WS-05 | 引导 E2E、T-20 |
| Task 13 | 整理闭环 | 整理模式、拖拽落点与排序 | P0 | 开发负责人（待指定） | Task 11 | 6–8 h | AC-WS-01、AC-WS-02、AC-WS-04 | E2E-04、拖拽单测 |
| Task 14 | 整理闭环 | 文件夹创建、编辑、删除与键盘路径 | P0 | 开发负责人（待指定） | Task 13 | 6–8 h | AC-WS-02、AC-WS-04、AC-LK-08 | T-19、E2E-04、文件夹单测 |
| Task 15 | 设置闭环 | 设置框架、我的、外观与壁纸 | P0 | 开发负责人（待指定） | Task 08、Task 12 | 6–8 h | AC-AP-01、AC-AP-02、AC-AP-03、AC-AP-04、AC-AP-06 | T-08、T-12、T-17、T-20、E2E-05 |
| Task 16 | 设置闭环 | 分类管理与网站迁移 | P0 | 开发负责人（待指定） | Task 11、Task 15 | 4–6 h | AC-LK-08、AC-WS-04 | E2E-03、分类单测 |
| Task 17 | 设置闭环 | 导出、导入、清空与保存状态 | P0 | 开发负责人（待指定） | Task 03、Task 16 | 5–7 h | AC-ST-01 至 AC-ST-06 | T-11、T-13、T-14、T-15、E2E-06 |
| Task 18 | 质量收口 | 无障碍、响应式、性能与视觉收口 | P0 | 开发负责人（待指定） | Task 07、Task 14、Task 17 | 7–10 h | AC-A11Y-01、AC-PERF-01 至 AC-PERF-03、AC-REL-01、AC-REL-02 | T-16、T-20、性能记录 |
| Task 19 | 质量收口 | 全量验证、安全审查与交付文档 | P0 | 开发负责人（待指定） | Task 18 | 5–7 h | AC-DELIVERY-01 至 AC-DELIVERY-04、AC-PR-01 至 AC-PR-04 | 全量单测、E2E-01 至 E2E-06、发布门槛 |

## 2. 工时汇总

| 切片 | 任务范围 | 最小工时 | 基线工时 | 最大工时 |
|---|---|---:|---:|---:|
| 骨架与数据层 | Task 01–04 | 13 h | 17 h | 21 h |
| 分类框架 | Task 05–07 | 13 h | 17 h | 21 h |
| 网站闭环 | Task 08–12 | 17 h | 23 h | 29 h |
| 整理闭环 | Task 13–14 | 12 h | 14 h | 16 h |
| 设置闭环 | Task 15–17 | 15 h | 18 h | 21 h |
| 质量收口 | Task 18–19 | 12 h | 14 h | 17 h |
| **合计** | **Task 01–19** | **83 h** | **103 h** | **124 h** |

## 3. 推荐执行顺序

### 3.1 串行关键路径

`Task 01 → Task 02 → Task 03 → Task 05 → Task 06 → Task 07 → Task 09 → Task 10 → Task 11 → Task 13 → Task 14 → Task 18 → Task 19`

这条路径决定最早可交付时间，优先保证其不被阻塞。

### 3.2 可并行分支

- **分支 A**：Task 04 在 Task 01 完成后即可开始，供 Task 05、Task 08、Task 10 使用。
- **分支 B**：Task 08 在 Task 05 完成后可开始，与 Task 06/07 并行。
- **分支 C**：Task 12 依赖 Task 08 和 Task 09，可与 Task 13/14 并行。
- **分支 D**：Task 15 在 Task 05、Task 08、Task 12 完成后可开始，与 Task 13/14 并行。
- **汇合点**：Task 18 必须等 Task 07、Task 14、Task 17 全部完成。

## 4. 提交与评审节奏

每个任务一次提交，提交信息使用以下格式：

```text
feat(task-07): add single-category viewport paging

- add wheel boundary detection and 450ms paging lock
- sync aria-current across rail and viewport
- cover T-01 to T-04 with Playwright assertions
```

评审时只检查该任务声明的文件、接口、验收项和测试用例。发现跨任务问题时创建新缺陷或回到对应任务，不在无关任务中顺手修改。

## 5. 进入开发实现的命令基线

每个任务结束至少执行：

```powershell
npm run typecheck
npm test
npm run build
```

涉及 DOM 或交互的任务追加：

```powershell
npm run test:e2e
```

完整发布验证以[里程碑与放行标准](./04-里程碑与放行标准.md)和[测试与质量检查](../07-测试与质量检查/README.md)为准。
