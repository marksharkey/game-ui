const React = require('react');
const PuzzlePageFrame = require('./puzzle-page-frame');
const h = React.createElement;

function HowToPlayPage({ game, date, dateLabel, backHref = '/', leaderboardHref, extraLinks, children }) {
  return h(PuzzlePageFrame, {
    game, date, dateLabel, leaderboardHref,
    extraLinks: h(React.Fragment, null, h('a', { href: '/practice' }, 'Practice'), extraLinks),
    firstLink: h('a', { href: backHref }, 'Back to puzzle'),
  }, h('h2', { className: 'pp-how-to-title' }, 'How to play'),
    h('div', { className: 'pp-how-to-content' }, children));
}
module.exports = HowToPlayPage;
