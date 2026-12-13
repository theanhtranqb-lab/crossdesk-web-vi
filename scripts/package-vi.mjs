import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const out = path.join(root, 'dist');
fs.mkdirSync(out, { recursive: true });
const files = [
  'index.html', 'styles.css', 'file_manager.css', 'web_client.js',
  'control.js', 'turn_credentials.js', 'file_download.js',
  'file_download_sw.js', 'file_browser.js', 'file_transfer.js',
  'file_manager.js', 'clipboard.js', 'display_resolutions.js',
  'session_controls.js', 'sponsors.js', 'vi.js',
  'vi_translations.json', 'manifest.json', 'favicon.ico', 'robots.txt',
];
for (const name of files) fs.copyFileSync(path.join(root, name), path.join(out, name));
for (const name of ['icons', 'vendor']) {
  fs.cpSync(path.join(root, name), path.join(out, name), { recursive: true, force: true });
}
console.log(`Packaged ${files.length} files and 2 asset folders in dist/`);
