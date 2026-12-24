// Prints static/resume.html to a PDF, so the download always matches the page.
// Runs before every build. Uses the Chrome or Edge already on this computer;
// set CHROME_PATH if it's installed somewhere unusual.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const page = join(root, 'static', 'resume.html');
const pdf = join(root, 'static', 'Forrest-Sorensen-Resume.pdf');

const browser = [
  process.env.CHROME_PATH,
  ...[process.env.PROGRAMFILES, process.env['PROGRAMFILES(X86)'], process.env.LOCALAPPDATA]
    .filter(Boolean)
    .flatMap((dir) => [
      join(dir, 'Google/Chrome/Application/chrome.exe'),
      join(dir, 'Microsoft/Edge/Application/msedge.exe')
    ]),
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium'
].find((path) => path && existsSync(path));

if (!browser) {
  console.error('Resume PDF: Chrome or Edge not found. Install one or set CHROME_PATH.');
  process.exit(1);
}

// remove the old copy first, so a failed run can't publish an outdated resume
rmSync(pdf, { force: true });

const profile = mkdtempSync(join(tmpdir(), 'resume-pdf-'));
const result = spawnSync(
  browser,
  [
    '--headless',
    '--disable-gpu',
    '--no-first-run',
    `--user-data-dir=${profile}`,
    '--no-pdf-header-footer',
    `--print-to-pdf=${pdf}`,
    pathToFileURL(page).href
  ],
  { encoding: 'utf8', timeout: 60_000 }
);
try {
  rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
} catch {
  // a leftover temp folder is harmless
}

if (!existsSync(pdf)) {
  console.error('Resume PDF: could not be created.', result.error ?? result.stderr);
  process.exit(1);
}

const pages = readFileSync(pdf, 'latin1').match(/\/Type\s*\/Page\b/g)?.length ?? 0;
console.log(`Resume PDF: created, ${pages} page${pages === 1 ? '' : 's'}`);
if (pages !== 1) console.warn('Resume PDF: WARNING, the resume no longer fits on one page.');
