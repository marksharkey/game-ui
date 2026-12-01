const React = require('react');
const h = React.createElement;

function OpeningPage({ game, date, difficulty, objective, edition, children, note, action,
  help = h('a', { href: '/how-to-play' }, 'How to play'), extraLinks }) {
  const day = date ? new Date(date + 'T12:00:00Z') : new Date();
  const dateLabel = day.toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric', year: 'numeric', timeZone: 'America/Phoenix',
  });
  return h('section', { className: 'pp-opening', style: { '--opening-accent': game.accent } },
    h('div', { className: 'pp-opening-brand' },
      h('span', { className: 'pp-opening-badge', 'aria-hidden': true, style: { color: game.badgeColor } }, game.badge),
      h('h1', null, game.wordmarkMain || game.name,
        h('span', null, game.wordmarkAccent), game.wordmarkSuffix && ' ' + game.wordmarkSuffix)),
    h('p', { className: 'pp-opening-meta' }, dateLabel, difficulty && h('strong', null, difficulty)),
    h('p', { className: 'pp-opening-objective' }, objective),
    edition && h('div', { className: 'pp-opening-edition' }, edition),
    children,
    note && h('p', { className: 'pp-opening-note' }, note),
    action && h('div', { className: 'pp-opening-action' }, action),
    h('nav', { className: 'pp-opening-links', 'aria-label': 'Puzzle information' }, help,
      h('a', { href: '/leaderboard' }, 'Leaderboard'), extraLinks));
}

module.exports = OpeningPage;
