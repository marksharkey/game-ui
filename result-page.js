const React = require('react');
const BoardHeading = require('./board-heading');
const h = React.createElement;

const titles = {
  completed: 'Puzzle complete',
  ended: 'You ended this puzzle',
  timeout: 'Time’s up',
  practice: 'Practice complete',
};

function ResultPage({ game, date, format, outcome = 'completed', practice = false, message, stats = [],
  posting, review, reviewLabel = 'Review my puzzle', reviewHref, children, extraActions,
  leaderboardHref = '/leaderboard', onChoosePractice }) {
  const heading = React.useRef(null);
  React.useEffect(() => { heading.current?.focus(); }, []);
  const values = stats.filter(([, value]) => value != null && value !== '');
  return h('section', { className: 'pp-result', 'aria-label': 'Puzzle result', style: { '--result-accent': game.accent } },
    h(BoardHeading, { game, date, practice }),
    h('div', { className: 'pp-result-body' },
      format && h('p', { className: 'pp-result-format' }, format),
      h('h2', { ref: heading, tabIndex: -1 }, titles[outcome]),
      message && h('p', null, message),
      values.length > 0 && h('dl', { className: 'pp-result-stats' }, values.map(([label, value]) =>
        h('div', { key: label }, h('dt', null, label), h('dd', null, value)))),
      practice && h('p', null, 'Practice results stay off the leaderboard.'),
      posting, children,
      h('div', { className: 'pp-result-actions' }, practice ?
        h('button', { type: 'button', className: 'pp-result-primary', onClick: onChoosePractice }, 'Choose another practice puzzle') :
        leaderboardHref && h('a', { href: leaderboardHref, className: 'pp-result-primary' }, 'View leaderboard'),
        reviewHref && h('a', { href: reviewHref }, reviewLabel), extraActions),
      review && h('details', { className: 'pp-result-review' }, h('summary', null, reviewLabel), review)));
}
module.exports = ResultPage;
