/**
 * 文件职责：浏览器启动入口，接收页面根节点并启动应用。
 * 依赖边界：只负责初始化和错误边界，不承载具体 UI 或业务规则。
 * 对应任务：Task 01、Task 05。
 */
import { APP_NAME } from './config';

export async function bootstrap(root: HTMLElement): Promise<void> {
  root.dataset.appName = APP_NAME;
}