import { expect, test } from '@playwright/test';
import { launchExtensionContext, openNewTab } from './extension-helper';

test('扩展接管新标签页并启动页屿根节点', async () => {
  const launched = await launchExtensionContext(true);

  try {
    const page = await openNewTab(launched.context);
    await expect(page).toHaveTitle('页屿 TabIsle');
    await expect(page.locator('[data-testid="workspace"]')).toBeVisible();
    await expect(page.locator('[data-testid="category-rail"]')).toBeAttached();
    await expect(page.locator('[data-testid="search-box"]')).toBeAttached();
    await expect(page.locator('[data-testid="workspace"]')).toHaveAttribute(
      'data-app-name',
      '页屿 TabIsle'
    );
  } finally {
    await launched.close();
  }
});

test('禁用扩展后新标签页不再显示页屿工作区', async () => {
  const launched = await launchExtensionContext(false);

  try {
    const page = await openNewTab(launched.context);
    await expect(page).not.toHaveTitle('页屿 TabIsle');
    await expect(page.locator('[data-testid="workspace"]')).toHaveCount(0);
  } finally {
    await launched.close();
  }
});
test('扩展应用基础画布样式', async () => {
  const launched = await launchExtensionContext(true);

  try {
    const page = await openNewTab(launched.context);
    await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(242, 245, 253)');
  } finally {
    await launched.close();
  }
});