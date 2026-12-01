const React = require('react');
const FixedBoardControls = require('./fixed-board-controls');
const h = React.createElement;

function BoardKeyboard({ onKey, disabled, enterDisabled, feedback, onClear }) {
  const key = (value, label, options = {}) => h('button', {
    key: value, type: 'button', disabled: disabled || (value === 'ENTER' && enterDisabled),
    className: 'pp-letter-key ' + (feedback ? feedback(value) || '' : ''),
    onMouseDown: event => event.preventDefault(),
    onClick: () => onKey(value), ...options,
  }, label);
  return h(FixedBoardControls, { className: 'pp-board-keyboard', role: 'group', 'aria-label': 'On-screen keyboard' },
    ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'].map(row => h('div', { className: 'pp-key-row', key: row },
      ...Array.from(row, letter => key(letter, letter)))),
    h('div', { className: 'pp-key-row pp-key-actions' }, key('ENTER', 'Enter', { 'aria-label': 'Enter' }),
      onClear && h('button', { type: 'button', disabled, onMouseDown: e => e.preventDefault(), onClick: onClear }, 'Clear'),
      key('⌫', '⌫', { 'aria-label': 'Backspace' })));
}
module.exports = BoardKeyboard;
