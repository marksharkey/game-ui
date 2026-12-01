const React = require('react');
const h = React.createElement;

function BoardHeading({ game, date, practice = false, dateLabel }) {
  const parts = typeof date === 'string' && /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  const formatted = parts ? Number(parts[2]) + '/' + Number(parts[3]) + '/' + parts[1] : '';
  return h('div', { className: 'pp-board-heading', style: { '--board-accent': game.accent } },
    h('div', { className: 'pp-board-brand' },
      h('span', { className: 'pp-board-icon', style: { color: game.badgeColor }, 'aria-hidden': true }, game.badge),
      h('h1', { 'aria-label': game.name }, game.wordmarkMain || game.name,
        game.name.startsWith(game.wordmarkMain + ' ') && ' ',
        h('span', null, game.wordmarkAccent), game.wordmarkSuffix)),
    h('div', { className: 'pp-board-meta' },
      dateLabel || h(React.Fragment, null, practice && 'Practice',
        practice && formatted && ' · ', formatted && h('time', { dateTime: date }, formatted))));
}
module.exports = BoardHeading;
