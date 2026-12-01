const React = require('react');
const h = React.createElement;

function NumberPad({ digits, label = 'Number tray', countLeft, singleUse = false, notes = false,
  selectedNotes = [], disabled = () => false, onEnter }) {
  return h('div', { className: 'number-tray pp-number-pad', role: 'group', 'aria-label': label,
    style: { '--pp-digits': digits.length } }, digits.map(digit => {
    const count = countLeft(digit);
    const status = singleUse ? (count === 0 ? '✓' : '') : count < 0 ? -count + ' over' : count + ' left';
    return h('button', { key: digit, type: 'button', disabled: disabled(digit), onClick: () => onEnter(digit),
      className: count < 0 ? 'inventory-over' : count === 0 ? 'used inventory-used' : '',
      'aria-label': (notes ? 'Toggle note ' : 'Enter ') + digit + (singleUse && !count ? ', used' : ''),
      'aria-pressed': notes ? selectedNotes.includes(digit) : undefined,
      'aria-describedby': !singleUse ? 'remaining-' + digit : undefined },
      h('b', null, digit), h('small', { id: 'remaining-' + digit }, status));
  }));
}
module.exports = NumberPad;
