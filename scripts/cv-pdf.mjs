// Renders the CV page of the built site (dist/) to a PDF next to it: dist/cv/Taisiia-Silkina-CV.pdf.
// Chromium keeps every <a href> as a clickable link in the PDF, whatever browser the reader downloads it with.
// Run after `npm run build`: `npm run cv:pdf` (needs a Playwright Chromium: `npx playwright install chromium`).
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright';

const BASE = (process.env.SITE_BASE || '/Portfolio').replace(/\/$/, '');
const DIST = new URL('../dist/', import.meta.url).pathname;
const OUT = join(DIST, 'cv', 'Taisiia-Silkina-CV.pdf');
const TYPES = {
  '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif',
  '.woff2': 'font/woff2', '.woff': 'font/woff',
};

// A small static server for dist/, mounted at the site's base path
const server = createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (!path.startsWith(`${BASE}/`)) return res.writeHead(404).end();
  let file = normalize(join(DIST, path.slice(BASE.length)));
  if (!file.startsWith(DIST)) return res.writeHead(403).end();
  try {
    if ((await stat(file)).isDirectory()) file = join(file, 'index.html');
    res.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' });
    res.end(await readFile(file));
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const { port } = server.address();

// CHROMIUM_PATH: use an installed Chromium instead of Playwright's own download
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
try {
  const page = await browser.newPage();
  await page.emulateMedia({ media: 'print' });
  await page.goto(`http://127.0.0.1:${port}${BASE}/cv/`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({ path: OUT, format: 'A4', preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
  console.log(`CV PDF: ${OUT}`);
} finally {
  await browser.close();
  server.close();
}
