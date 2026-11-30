import { chromium, type BrowserContext } from '@playwright/test';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const extensionPath = resolve('dist');

export interface ExtensionTestContext {
  context: BrowserContext;
  close(): Promise<void>;
}

export async function launchExtensionContext(loadExtension = true): Promise<ExtensionTestContext> {
  const userDataDir = await mkdtemp(join(tmpdir(), 'tabisle-e2e-'));
  const args = loadExtension
    ? [`--disable-extensions-except=${extensionPath}`, `--load-extension=${extensionPath}`]
    : [];

  const context = await chromium.launchPersistentContext(userDataDir, {
    channel: process.env.TABISLE_E2E_CHANNEL === 'chrome' ? 'chrome' : 'chromium',
    headless: true,
    args
  });

  return {
    context,
    async close() {
      await context.close();
      await rm(userDataDir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
    }
  };
}

export async function openNewTab(context: BrowserContext) {
  const page = await context.newPage();
  await page.goto('chrome://newtab/');
  return page;
}