/**
 * 文件职责：定义 AppCommand、输入载荷和对应纯函数 reducer，是持久化写操作的唯一入口。
 * 依赖边界：不直接调用 Chrome API；异步副作用返回 AppEffect 交由 effects.ts 执行。
 * 对应任务：Task 05
 * 当前状态：仅建立文件边界，业务实现后续按测试驱动完成。
 */
export {};