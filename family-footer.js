const React = require('react');
require('./family-footer.css');

const h = React.createElement;
const { loadedRelease, supportLink } = require('./release-info');
const address = 'games@precisionpros.com';

function supportHref(game, release) {
  const page = window.location.pathname.replace(/\/+$/, '');
  const leaderboard = page === '/leaderboard' || document.querySelector('.pp-leaderboard-page');
  const topic = leaderboard ? ' leaderboard' : page === '/practice' ? ' practice' : '';
  return supportLink(game + topic + ' question', game, window.location.pathname, release);
}

function FamilyFooter({ game, hubHref = window.location.origin }) {
  const [release] = React.useState(loadedRelease);
  const [showAddress, setShowAddress] = React.useState(false);
  // Some games navigate without remounting the page shell.
  const refreshSubject = event => { event.currentTarget.href = supportHref(game, release); };
  return h('footer', { className: 'pp-family-footer' },
    h('a', { href: new URL('/privacy.html', hubHref).href, target: game === 'Games Hub' ? undefined : '_blank', rel: 'noopener noreferrer' }, 'Privacy policy'),
    h('a', { href: supportHref(game, release), onFocus: refreshSubject, onContextMenu: refreshSubject,
      onClick: event => { refreshSubject(event); setShowAddress(true); } }, 'Contact support'),
    release && h('small', { className: 'pp-release-label', title: release.timestamp }, release.label),
    showAddress && h('span', { className: 'pp-support-address', role: 'status' }, address));
}

module.exports = FamilyFooter;
