const React = require('react');

function usePracticeClock() {
  const [clock, setClock] = React.useState(() => ({ start: Date.now(), bank: 0 }));
  const [now, setNow] = React.useState(Date.now);
  React.useEffect(() => {
    if (clock.start === null) return undefined;
    const id = setInterval(() => setNow(Date.now()), 100);
    return () => clearInterval(id);
  }, [clock.start]);
  function setPaused(paused) {
    const at = Date.now();
    setNow(at);
    setClock(previous => {
      if (paused && previous.start !== null) return { start: null, bank: previous.bank + at - previous.start };
      if (!paused && previous.start === null) return { start: at, bank: previous.bank };
      return previous;
    });
  }
  return { paused: clock.start === null, setPaused, elapsed: clock.bank + (clock.start === null ? 0 : Math.max(0, now - clock.start)) };
}

function usePracticeTimerPreference() {
  const [visible, setVisible] = React.useState(false);
  React.useEffect(() => {
    const token = new URLSearchParams(window.location.search).get('hub_token') || localStorage.getItem('hubToken');
    if (!token) return undefined;
    const local = ['127.0.0.1', 'localhost'].includes(window.location.hostname);
    const base = process.env.REACT_APP_HUB_API_URL || (local ? 'http://127.0.0.1:8000/api' : 'https://games.precisionpros.com/api');
    const controller = new AbortController();
    fetch(base.replace(/\/$/, '') + '/me/preferences/', { headers: { Authorization: 'Bearer ' + token }, signal: controller.signal })
      .then(response => response.ok ? response.json() : null)
      .then(value => { if (!controller.signal.aborted) setVisible(value?.show_timer === true); })
      .catch(() => {});
    return () => controller.abort();
  }, []);
  return visible;
}
module.exports = { usePracticeClock, usePracticeTimerPreference };
