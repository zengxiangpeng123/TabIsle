import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { APP_NAME, APP_VERSION } from '../../src/config';

const projectRoot = fileURLToPath(new URL('../..', import.meta.url));
const manifestPath = fileURLToPath(new URL('../../public/manifest.json', import.meta.url));

interface Manifest {
  manifest_version: number;
  name: string;
  version: string;
  chrome_url_overrides?: { newtab?: string };
  permissions?: string[];
  host_permissions?: string[];
  background?: unknown;
  content_security_policy?: { extension_pages?: string };
  icons?: Record<string, string>;
}

function readManifest(): Manifest {
  return JSON.parse(readFileSync(manifestPath, 'utf8')) as Manifest;
}

describe('Task 01 工程骨架', () => {
  it('应用常量与扩展清单名称和版本一致', () => {
    const manifest = readManifest();

    expect(APP_NAME).toBe('页屿 TabIsle');
    expect(manifest.name).toBe(APP_NAME);
    expect(APP_VERSION).toBe('0.1.0');
    expect(manifest.version).toBe(APP_VERSION);
  });

  it('扩展只声明新标签页所需的最小权限和 CSP', () => {
    const manifest = readManifest();

    expect(manifest.manifest_version).toBe(3);
    expect(manifest.chrome_url_overrides?.newtab).toBe('newtab.html');
    expect(manifest.permissions).toEqual(['storage', 'favicon']);
    expect(manifest.host_permissions).toBeUndefined();
    expect(manifest.background).toBeUndefined();
    expect(manifest.content_security_policy?.extension_pages).toBe(
      "script-src 'self'; object-src 'self';"
    );
  });

  it('扩展图标文件齐全且路径存在于构建源目录', () => {
    const manifest = readManifest();
    const expectedSizes = ['16', '32', '48', '128'];

    expect(manifest.icons).toBeDefined();
    for (const size of expectedSizes) {
      const iconPath = manifest.icons?.[size];
      expect(iconPath).toBe(`icons/icon-${size}.png`);
      expect(existsSync(`${projectRoot}/public/${iconPath}`)).toBe(true);
    }
  });

  it('开发脚本覆盖类型检查、单元测试、构建和端到端测试', () => {
    const packageJson = JSON.parse(
      readFileSync(`${projectRoot}/package.json`, 'utf8')
    ) as { scripts?: Record<string, string> };

    expect(packageJson.scripts?.typecheck).toBe('tsc --noEmit');
    expect(packageJson.scripts?.test).toBe('vitest run');
    expect(packageJson.scripts?.build).toBe('npm run typecheck && vite build');
    expect(packageJson.scripts?.['test:e2e']).toBe('playwright test');
  });
});