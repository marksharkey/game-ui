const React = require('react');
const { liveTime } = require('./clock-format');
const h = React.createElement;

function BoardStatus({ children, milliseconds, countdown = false, onPause, pauseDisabled = false }) {
  return h('div', { className: 'pp-board-status' },
    h('div', { className: 'pp-board-progress' }, children),
    h('div', { className: 'pp-board-session' },
      milliseconds != null && h('span', { className: 'pp-board-clock', role: 'timer',
        'aria-label': countdown ? 'Time remaining' : 'Elapsed time' },
        h('small', null, countdown ? 'Time left' : 'Time'), ' ', liveTime(milliseconds, countdown)),
      onPause && h('button', { type: 'button', onClick: onPause, disabled: pauseDisabled }, 'Pause')));
}
module.exports = BoardStatus;
