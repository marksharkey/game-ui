const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const abbreviations = ['Sun', 'Mon', 'Tues', 'Wed', 'Thurs', 'Fri', 'Sat'];
const arizonaDay = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Phoenix', year: 'numeric', month: '2-digit', day: '2-digit',
});

function formatPuzzleDate(value, compact = false) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return '';
  const date = new Date(value + 'T12:00:00Z');
  if (Number.isNaN(date.getTime()) || !date.toISOString().startsWith(value)) return '';
  const weekday = (compact ? abbreviations : weekdays)[date.getUTCDay()];
  return weekday + ', ' + (date.getUTCMonth() + 1) + '/' + date.getUTCDate() + '/' + date.getUTCFullYear();
}

module.exports = { formatPuzzleDate, todayInArizona: () => arizonaDay.format(new Date()) };
