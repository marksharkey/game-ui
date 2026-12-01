const { createElement: h } = require('react');
const { formatPuzzleDate } = require('./puzzle-date');

function DateLabel({ date }) {
  const full = formatPuzzleDate(date);
  if (!full) return null;
  const [weekday, numeric] = full.split(', ');
  return h('time', { dateTime: date, className: 'pp-puzzle-date' },
    h('span', { className: 'pp-date-full' }, weekday + ', '),
    h('span', { className: 'pp-date-short' }, formatPuzzleDate(date, true).split(', ')[0] + ', '),
    numeric);
}
module.exports = DateLabel;
