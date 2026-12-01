const React = require('react');
const h = React.createElement;

const PuzzlePageFrame = require('./puzzle-page-frame');

function OpeningPage({ game, date, dateLabel, tagline, objective, highlight, children, note, action,
  help = h('a', { href: '/how-to-play' }, 'How to play'), extraLinks }) {
  const footerLinks = h(React.Fragment, null, h('a', { href: '/practice' }, 'Practice'), extraLinks);
  return h(PuzzlePageFrame, { game, date, dateLabel, tagline, firstLink: help, extraLinks: footerLinks },
    h('p', { className: 'pp-opening-objective' }, objective),
    highlight && h('aside', { className: 'pp-opening-highlight', 'aria-label': highlight.title },
      h('strong', null, highlight.icon && h('span', { 'aria-hidden': true }, highlight.icon + ' '), highlight.title),
      h('p', null, highlight.description)),
    children,
    note && h('p', { className: 'pp-opening-note' }, note),
    action && h('div', { className: 'pp-opening-action' }, action));
}

module.exports = OpeningPage;
