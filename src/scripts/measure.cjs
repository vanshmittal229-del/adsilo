// Lab measurements only. No ranking or field Core Web Vitals claims.
const fs = require('node:fs');
const path = require('node:path');
const { createRequire } = require('node:module');
const runtimeRequire = process.env.BROWSER_NODE_MODULES
  ? createRequire(path.resolve(process.env.BROWSER_NODE_MODULES, '../package.json'))
  : require;
const { chromium } = runtimeRequire('playwright');

async function main() {
  const base = process.argv[2] || 'http://localhost:3000';
  const output = process.argv[3] || '../seo-evidence/baseline.json';
  const browser = await chromium.launch({
    headless: true,
    ...(process.env.BROWSER_EXECUTABLE ? { executablePath: process.env.BROWSER_EXECUTABLE } : {}),
  });
  const measurements = [];
  try {
    for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
      for (let run = 1; run <= 3; run++) {
        const context = await browser.newContext({ viewport });
        const page = await context.newPage();
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        await page.addInitScript(() => {
          window.lab = { lcp: 0, cls: 0, longTasks: 0, blockingTime: 0 };
          for (const type of ['largest-contentful-paint', 'layout-shift', 'longtask']) {
            new PerformanceObserver(list => {
              for (const entry of list.getEntries()) {
                if (type === 'largest-contentful-paint') window.lab.lcp = entry.startTime;
                if (t¶»§q«^