const React = require('react');
const h = React.createElement;

function PuzzlePageFrame({ game, date, dateLabel, tagline = game.tagline, children, firstLink, heading,
  leaderboardHref = '/leaderboard', extraLinks, showNavigation = true }) {
  const day = date ? new Date(date + 'T12:00:00Z') : new Date();
  const displayDate = dateLabel || day.toLocaleDateString('en-US', {
    month: 'numeric', day: 'numeric', year: 'numeric', timeZone: 'America/Phoenix',
  });
  return h('section', { className: 'pp-opening', style: { '--opening-accent': game.accent } },
    heading || h('div', { className: 'pp-opening-heading' },
      h('div', { className: 'pp-opening-brand' },
        h('span', { className: 'pp-opening-badge', 'aria-hidden': true, style: { color: game.badgeColor } }, game.badge),
        h('h1', null, game.wordmarkMain || game.name,
          game.name.startsWith(game.wordmarkMain + ' ') && ' ',
          h('span', null, game.wordmarkAccent), game.wordmarkSuffix && h('wbr'), game.wordmarkSuffix)),
      h('div', { className: 'pp-opening-meta' }, displayDate)),
    tagline && h('p', { className: 'pp-opening-tagline' }, tagline),
    children,
    showNavigation && h('nav', { className: 'pp-opening-links', 'aria-label': 'Puzzle information' }, firstLink,
      h('a', { href: leaderboardHref }, 'Leaderboard'), extraLinks));
}
module.exports = PuzzlePageFrame;
