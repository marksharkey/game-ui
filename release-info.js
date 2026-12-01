// This module also runs as a standalone script on the Hub's plain HTML pages.
function releaseDetails(info, dev) {
  if (!info || !info.id || !info.at) return null;
  const date = new Date(info.at);
  if (!Number.isFinite(date.getTime())) return null;
  const day = date.toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric', timeZone: 'America/Phoenix' });
  const label = dev ? 'Dev build' : info.deployed ? 'Updated' : 'Built';
  return { label: label + ' ' + day + ' · #' + info.id, timestamp: date.toISOString(), commit: info.commit };
}

function supportLink(subject, game, page, release) {
  const query = new URLSearchParams({ subject });
  if (release) {
    const lines = ['', '', 'Game: ' + game, 'Page: ' + page, 'Release: ' + release.label,
      'Release timestamp: ' + release.timestamp];
    if (release.commit) lines.push('Git commit: ' + release.commit);
    query.set('body', lines.join('\r\n'));
  }
  return 'mailto:games@precisionpros.com?' + query.toString().replace(/\+/g, '%20');
}

function loadedRelease() {
  const meta = document.querySelector('meta[name="pp-release"]')?.content;
  const info = meta?.startsWith('{') ? JSON.parse(meta) : window.ppGameRelease;
  return releaseDetails(info, ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname) || info?.dev);
}

function updateStaticFooter() {
  const footer = document.querySelector('footer[data-pp-support-page]');
  const release = loadedRelease();
  if (!footer || !release) return;
  const link = footer.querySelector('a[href^="mailto:"]');
  const label = document.createElement('small');
  label.className = 'pp-release-label';
  label.textContent = release.label;
  label.title = release.timestamp;
  footer.append(label);
  link.href = supportLink(footer.dataset.ppSupportPage + ' question', 'Games Hub', location.pathname, release);
}

if (typeof module !== 'undefined') module.exports = { releaseDetails, loadedRelease, supportLink };
