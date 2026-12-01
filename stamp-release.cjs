// Stamp the built HTML, so tabs opened before another release keep their own identity.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { execFileSync } = require('node:child_process');

const dev = process.argv.includes('--dev');
const deployed = process.argv.includes('--deploy') || process.env.PP_DEPLOY === '1';
const folder = path.resolve(dev ? 'public' : process.env.BUILD_PATH || 'build');
const at = new Date().toISOString();
let commit = process.env.PP_RELEASE_COMMIT || '';
if (!commit) {
  try { commit = execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); }
  catch { /* A source archive can still be identified by its release ID. */ }
}
const id = crypto.createHash('sha256').update(commit + at + crypto.randomUUID()).digest('hex').slice(0, 8);
const info = { id, at, commit: /^[a-f\d]{7,64}$/i.test(commit) ? commit : '', deployed, dev };
const source = 'window.ppGameRelease=Object.freeze(' + JSON.stringify(info) + ');\n' +
  fs.readFileSync(path.join(__dirname, 'release-info.js'), 'utf8') +
  "\ndocument.addEventListener('DOMContentLoaded', updateStaticFooter, { once: true });\n";
fs.writeFileSync(path.join(folder, 'release-info.js'), source);
if (!dev) {
  // Inline the metadata in each entry document; no second request can race a newer release.
  for (const file of fs.readdirSync(folder).filter(file => file.endsWith('.html'))) {
    const dest = path.join(folder, file);
    const html = fs.readFileSync(dest, 'utf8');
    const releaseMeta = '<meta name="pp-release" content=\'' + JSON.stringify(info) + '\'>';
    const updated = html.replace(/<meta\s+name=["']?pp-release["']?\s+content=(?:"[^"]*"|'[^']*'|[^\s>]+)\s*\/?>/i, releaseMeta);
    fs.writeFileSync(dest, updated);
  }
}
