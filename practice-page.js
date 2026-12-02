const { ConfirmButton } = require('./confirm-action');
const React = require('react');
const BoardHeading = require('./board-heading');
const ResultPage = require('./result-page');
const { PracticeContext, usePracticeResult } = require('./practice-outcome');
const { usePracticeTimerPreference } = require('./practice-clock');
const Frame = require('./puzzle-page-frame');
const { formatPuzzleDate } = require('./puzzle-date');
const h = React.createElement;

function PracticeFrame({ game, date, dateLabel, playing = false, children }) {
  return h(Frame, { game, showNavigation: !playing, tagline: '', heading: h(BoardHeading, { game, date, dateLabel, practice: true }),
    firstLink: h('a', { href: '/' }, 'Back to puzzle'),
    extraLinks: h('a', { href: '/how-to-play' }, 'How to play'),
  },
    h('div', { className: 'pp-practice-content' }, children));
}

function PracticePage({ game, puzzles, Board, renderReview, children }) {
  const showTimer = usePracticeTimerPreference();
  const [choice, setChoice] = React.useState(puzzles[0].date);
  const [active, setActive] = React.useState(null);
  const [attempt, setAttempt] = React.useState(0);
  const [result, finish] = usePracticeResult();
  const complete = React.useCallback(details => finish({ date: active.date, format: active.format, ...details }), [active, finish]);
  if (result) return h('main', null, h(ResultPage, { game, practice: true, outcome: 'practice', ...result,
    review: renderReview && result.board ? renderReview(result.board, puzzles.find(p => p.date === result.date)) : result.review,
    onChoosePractice: () => { setActive(null); finish(null); } }));
  if (active) return h(React.Fragment, null,
    h(PracticeContext.Provider, { value: complete }, h(Board, { key: attempt, puzzle: active, showTimer })),
    h('nav', { className: 'pp-practice-tools pp-replay-tools', 'aria-label': 'Practice actions' },
      h(ConfirmButton, { game, question: 'Restart this practice puzzle?', detail: 'Your practice progress will be cleared. Daily standings are unaffected.', action: 'Restart practice', onConfirm: () => setAttempt(i => i + 1) }, 'Restart practice'),
      h('button', { type: 'button', onClick: () => setActive(null) }, 'Choose another puzzle')));
  return h('main', { className: 'pp-practice-page' },
    h(PracticeFrame, { game }, h('form', { className: 'pp-practice-picker', onSubmit: e => {
        e.preventDefault();
        setActive(puzzles.find(p => p.date === choice));
      } }, h('p', null, 'Play a past puzzle. Practice results stay off the leaderboard.'),
      h('label', null, 'Practice puzzle', h('select', { value: choice, onChange: e => setChoice(e.target.value) },
        puzzles.map(p => h('option', { key: p.date, value: p.date },
          formatPuzzleDate(p.date, true) + ' · ' + p.format)))),
      children, h('div', { className: 'pp-opening-action' }, h('button', { type: 'submit' }, 'Start practice')))));
}

module.exports = { PracticePage, PracticeFrame };
