// Memory of an idle headless Chrome with one empty page (the baseline for run-browser.mjs's peakChromeMB).
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { chromium } from 'playwright-core';
const profile = fs.mkdtempSync(path.join(process.env.TEMP ?? '.', 'diar-chrome-'));
const context = await chromium.launchPersistentContext(profile, { channel: 'chrome', headless: true, args: ['--no-first-run'] });
const page = await context.newPage();
await page.goto('about:blank');
await new Promise((r) => setTimeout(r, 3000));
const ps = "Get-CimInstance Win32_Process -Filter \"Name='chrome.exe'\" | Where-Object { $_.CommandLine -like '*" + path.basename(profile) + "*' } | Measure-Object -Property WorkingSetSize -Sum | Select-Object -ExpandProperty Sum";
console.log('idle headless Chrome, all its processes:', Math.round(Number(execFileSync('powershell', ['-NoProfile', '-Command', ps], { encoding: 'utf8' }).trim()) / 1e6), 'MB');
await context.close();
try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
