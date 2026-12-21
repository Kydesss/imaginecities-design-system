#!/usr/bin/env node
/**
 * Writes dist-export/wireframes.html: every wireframe as static markup with all CSS
 * inlined, ready for Figma's HTML-to-design conversion. Each page sits in a
 * `.wf-export` element at a fixed desktop width, so a `.wf-export` selector turns each
 * page into its own frame. Also writes one file per page for one-at-a-time imports.
 *
 * Usage: npm run export
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const APP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(APP, 'dist-export');

const vite = await createServer({ root: APP, server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
try {
  const { renderAll } = await vite.ssrLoadModule('/src/export.tsx');
  const css = ['src/tokens.css', 'src/wireframe.css']
    .map((f) => fs.readFileSync(path.join(APP, f), 'utf8'))
    .join('\n');

  // Desktop frames at the width the existing Figma designs use; the IA board is wider.
  const exportCss = `
body { margin: 0; padding: 40px; background: var(--ic-color-background); }
.wf-export { width: 1200px; margin: 0 0 120px; }
.wf-export-wide { width: 1440px; }
.wf-export .frame { max-width: none; width: 100%; }
`;
  // Figma doesn't fetch URLs, so photos and logos go in as data URIs.
  const inline = (html) =>
    html.replace(/src="\/site\/([^"]+)"/g, (_, file) => {
      const type = file.endsWith('.png') ? 'png' : 'jpeg';
      const data = fs.readFileSync(path.join(APP, 'public', 'site', file)).toString('base64');
      return `src="data:image/${type};base64,${data}"`;
    });
  const pages = renderAll().map((p) => ({ ...p, html: inline(p.html) }));
  const doc = (title, body) => `<!doctype html>
<html lang="en-CA"><head><meta charset="utf-8"><title>${title}</title>
<style>${css}\n${exportCss}</style></head>
<body>${body}</body></html>`;

  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, 'wireframes.html'), doc('IC Redesign Wireframes', pages.map((p) => p.html).join('\n')));
  pages.forEach((p, i) => {
    fs.writeFileSync(path.join(OUT, `${String(i).padStart(2, '0')}.html`), doc(p.name, p.html));
  });
  fs.writeFileSync(path.join(OUT, 'names.json'), JSON.stringify(pages.map((p) => p.name), null, 2));
  console.log(`wrote ${pages.length} pages to ${path.relative(process.cwd(), OUT)}`);
} finally {
  await vite.close();
}
