const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createRequire } = require('node:module');
const runtimeRequire = process.env.BROWSER_NODE_MODULES
  ? createRequire(path.resolve(process.env.BROWSER_NODE_MODULES, '../package.json')) : require;
const { chromium } = runtimeRequire('playwright');

async function main() {
  const base = process.argv[2] || 'http://127.0.0.1:3100';
  const browser = await chromium.launch({ headless: true, ...(process.env.BROWSER_EXECUTABLE ? { executablePath: process.env.BROWSER_EXECUTABLE } : {}) });
  const checks = [];
  const errors = [];
  fs.mkdirSync('../seo-evidence', { recursive: true });
  try {
    for (const width of [360, 390, 768, 1440]) {
      const context = await browser.newContext({ viewport: { width, height: 900 }, permissions: ['clipboard-read', 'clipboard-write'] });
      const page = await context.newPage();
      page.on('pageerror', error => errors.push(error.message));
      page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
      assert.equal((await page.goto(base, { waitUntil: 'networkidle' })).status(), 200);
      await page.waitForTimeout(2500);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `overflow ${width}`);
      assert.equal(await page.locator('.stage').first().evaluate(el => getComputedStyle(el).opacity), '1');
      // The original design¶»§q«^