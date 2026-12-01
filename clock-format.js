function clockParts(seconds) {
  const minutes = String(Math.floor(seconds / 60)).padStart(2, '0');
  return minutes + ':' + String(seconds % 60).padStart(2, '0');
}

function liveTime(milliseconds, countdown = false) {
  const seconds = Math.max(0, milliseconds) / 1000;
  return clockParts(countdown ? Math.ceil(seconds) : Math.floor(seconds));
}

function resultTime(milliseconds) {
  if (milliseconds == null || !Number.isFinite(Number(milliseconds))) return '—';
  const ms = Math.max(0, Math.round(milliseconds));
  return clockParts(Math.floor(ms / 1000)) + '.' + String(ms % 1000).padStart(3, '0');
}

module.exports = { liveTime, resultTime };
