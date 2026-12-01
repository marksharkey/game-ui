const React = require('react');
const BoardHeading = require('./board-heading');
const h = React.createElement;

const titles = {
  completed: 'Puzzle complete',
  ended: 'You ended this puzzle',
  timeout: 'Time’s up',
  practice: 'Practice complete',
};

function ResultReview({ label, children, load }) {
  const [content, setContent] = React.useState(null);
  const [error, setError] = React.useState(false);
  const request = React.useRef(null);
  React.useEffect(() => () => request.current?.abort(), []);

  async function open(event) {
    if (!event.currentTarget.open || !load || request.current || content !== null) return;
    const controller = new AbortController();
    request.current = controller;
    setError(false);
    try {
      const result = await load(controller.signal);
      if (!controller.signal.aborted) setContent(result);
    } catch {
      if (!controller.signal.aborted) setError(true);
    } finally {
      request.current = null;
    }
  }

  return h('details', { className: 'pp-result-review', onToggle: open },
    h('summary', null, label),
    children || content || (load && h('p', { role: 'status' },
      error ? 'Could not load the puzzle. Close and reopen to try again.' : 'Loading puzzle…')));
}

function ResultPage({ game, date, format, outcome = 'completed', practice = false, message, stats = [],
  saved = true, posting, review, loadReview, reviewLabel = 'Review my puzzle', reviewHref, children, extraActions,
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
      practice ? h('p', null, 'Practice results stay off the leaderboard.') : saved && h('p', { className: 'pp-save-status' }, 'Your result is saved.'),
      posting && h('div', { className: 'pp-result-posting', 'aria-live': 'polite' }, posting),
      h('div', { className: 'pp-result-actions' }, practice ?
        h('button', { type: 'button', className: 'pp-result-primary', onClick: onChoosePractice }, 'Choose another practice puzzle') :
        leaderboardHref && h('a', { href: leaderboardHref, className: 'pp-result-primary' }, 'View leaderboard'),
        extraActions),
      children,
      (review || loadReview) && h(ResultReview, { key: game.name + date, label: reviewLabel, load: loadReview }, review),
      reviewHref && h('a', { className: 'pp-result-review-link', href: reviewHref }, reviewLabel)));
}
module.exports = ResultPage;
