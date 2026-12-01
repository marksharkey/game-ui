const React = require('react');
const h = React.createElement;

function OpeningPage({ game, date, dateLabel, tagline, objective, highlight, children, note, action,
  help = h('a', { href: '/how-to-play' }, 'How to play'), extraLinks }) {
  const day = date ? new Date(date + 'T12:00:00Z') : new Date();
  const displayDate = dateLabel || day.toLocaleDateString('en-US', {
    month: 'numeric', day: 'numeric', year: 'numeric', timeZone: 'America/Phoenix',
  });
  return h('section', { className: 'pp-opening', style: { '--opening-accent': game.accent } },
    h('div', { className: 'pp-opening-heading' },
      h('div', { className: 'pp-opening-brand' },
        h('span', { className: 'pp-opening-badge', 'aria-hidden': true, style: { color: game.badgeColor } }, game.badge),
        h('h1', null, game.wordmarkMain || game.name,
          game.name.startsWith(game.wordmarkMain + ' ') && ' ',
          h('span', null, game.wordmarkAccent), game.wordmarkSuffix && h('wbr'), game.wordmarkSuffix)),
      h('div', { className: 'pp-opening-meta' }, displayDate)),
    tagline && h('p', { className: 'pp-opening-tagline' }, tagline),
    h('p', { className: 'pp-opening-objective' }, objective),
    highlight && h('aside', { className: 'pp-opening-highlight', 'aria-label': highlight.title },
      h('strong', null, highlight.icon && h('span', { 'aria-hidden': true }, highlight.icon + ' '), highlight.title),
      h('p', null, highlight.description)),
    children,
    note && h('p', { className: 'pp-opening-note' }, note),
    action && h('div', { className: 'pp-opening-action' }, action),
    h('nav', { className: 'pp-opening-links', 'aria-label': 'Puzzle information' }, help,
      h('a', { href: '/leaderboard' }, 'Leaderboard'), extraLinks));
}

module.exports = OpeningPage;
