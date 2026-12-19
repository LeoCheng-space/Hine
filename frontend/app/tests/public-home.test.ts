import { expect, test } from 'bun:test';
import { resolve } from 'node:path';

const app = resolve(import.meta.dir, '..');
const page = await Bun.file(resolve(app, 'public/home.html')).text();

test('public project page uses local CSP-compatible assets and actual account entry points', async () => {
  expect(page).toContain('lang="zh-Hant"');
  expect(page).toContain('href="/login"');
  expect(page).toContain('href="/register"');
  expect(page).toContain('id="download"');
  expect(page).toContain('id="features"');
  expect(page.match(/<article>/g)?.length).toBe(6);
  expect(page).not.toMatch(/<script\b|<style\b|\sstyle\s*=|\son\w+\s*=/i);
  expect(await Bun.file(resolve(app, 'public/home.css')).exists()).toBe(true);
  expect(await Bun.file(resolve(app, 'public/hine-logo.jpg')).exists()).toBe(true);
  expect(page).toContain('本版未提供');
});

test('build ships all public site assets and account screen links back', async () => {
  const build = await Bun.file(resolve(app, 'build.ts')).text();
  const account = await Bun.file(resolve(app, 'src/AccountPages.tsx')).text();
  for (const name of ['home.html', 'home.css', 'hine-logo.jpg']) {
    expect(build).toContain("'" + name + "'");
  }
  expect(account).toContain('href="/home.html"');
});
