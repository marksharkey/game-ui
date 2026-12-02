const React = require('react');
const { liveTime } = require('./clock-format');
const h = React.createElement;

function BoardStatus({ children, milliseconds, countdown = false, resumed = false, onPause, pauseDisabled = false }) {
  const [dismissed, setDismissed] = React.useState(false);
  React.useEffect(() => {
    if (!resumed) return;
    const dismiss = () => setDismissed(true);
    // Dismiss after activation so the notice cannot move a button between press and release.
    window.addEventListener('click', dismiss, { once: true });
    window.addEventListener('keydown', dismiss, { once: true });
    return () => {
      window.removeEventListener('click', dismiss);
      window.removeEventListener('keydown', dismiss);
    };
  }, [resumed]);
  return h(React.Fragment, null, resumed && !dismissed && h('p', { className: 'pp-clock-notice', role: 'status' }, 'Your timer continued while you were away.'),
    h('div', { className: 'pp-board-status' },
    h('div', { className: 'pp-board-progress' }, children),
    h('div', { className: 'pp-board-session' },
      milliseconds != null && h('span', { className: 'pp-board-clock', role: 'timer',
        'aria-label': countdown ? 'Time remaining' : 'Elapsed time' },
        h('small', null, countdown ? 'Time left' : 'Time'), ' ', liveTime(milliseconds, countdown)),
      onPause && h('button', { type: 'button', onClick: onPause, disabled: pauseDisabled }, 'Pause'))));
}
module.exports = BoardStatus;
