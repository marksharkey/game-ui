const React = require('react');
const familyTitleBar = require('./family-title-bar');
require('./styles.css');

const h = React.createElement;

function getHubToken() {
  if (typeof window === 'undefined') return '';
  const token = new URLSearchParams(window.location.search).get('hub_token') || localStorage.getItem('hubToken') || '';
  if (token) localStorage.setItem('hubToken', token);
  return token;
}

function hubHeaders() {
  const token = getHubToken();
  return token ? { 'X-Hub-Token': token } : {};
}

function hubStatusUrl() {
  if (typeof process !== 'undefined' && process.env && process.env.REACT_APP_HUB_API_URL) {
    return `${process.env.REACT_APP_HUB_API_URL.replace(/\/$/, '')}/games/status/`;
  }
  const local = typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
  return local ? 'http://127.0.0.1:8000/api/games/context/' : 'https://games.precisionpros.com/api/games/context/';
}

async function fetchGameStatuses() {
  const data = await fetchHubContext();
  return Object.fromEntries(Object.entries(data.games || {}).map(([key, value]) => [key, value.played === true]));
}

function withHubToken(href) {
  const token = getHubToken();
  if (!token || !href) return href;
  try {
    const url = new URL(href, window.location.origin);
    if (!url.searchParams.has('hub_token')) url.searchParams.set('hub_token', token);
    return url.toString();
  } catch {
    return href;
  }
}

async function fetchHasPlayedToday(endpoint, playerName = '') {
  const url = new URL(endpoint, window.location.origin);
  if (playerName) url.searchParams.set('player_name', playerName);
  const response = await fetch(url.toString(), { headers: hubHeaders() });
  if (!response.ok) throw new Error(`Play status request failed: ${response.status}`);
  const data = await response.json();
  const played = data.has_played_today !== undefined ? data.has_played_today : (data.has_played !== undefined ? data.has_played : data.played);
  return typeof played === 'boolean' ? played : undefined;
}

function formatLeaderboardDate(value) {
  if (!value) return 'Today';
  return new Date(`${value}T12:00:00`).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
}

function GameBrand({ game, size = 'header', markOnly = false, className = '' }) {
  return h('div', { className: `pp-game-brand pp-game-brand-${size} ${markOnly ? 'pp-game-brand-mark-only' : ''} ${className}`.trim(), style: { '--pp-accent': game.accent } },
    h('div', { className: 'pp-game-brand-badge', style: { color: game.badgeColor || '#fff' } }, game.badge),
    !markOnly && h('div', { className: `pp-game-brand-wordmark${game.wordmarkSuffix ? ' pp-game-brand-wordmark-has-suffix' : ''}` },
      h('span', null, game.wordmarkMain || game.name),
      h('span', null, game.wordmarkAccent || 'Pro'),
      game.wordmarkSuffix && h('span', { className: 'pp-game-brand-wordmark-suffix' }, game.wordmarkSuffix)
    )
  );
}

function hubContextUrl() {
  const configured = typeof process !== 'undefined' && process.env && process.env.REACT_APP_HUB_API_URL;
  if (configured) return `${configured.replace(/\/$/, '')}/games/context/`;
  return hubStatusUrl().replace(/games\/status\/$/, 'games/context/');
}

// Only share requests while in flight. Completed data is never reused across a
// new request, so returning after a solve cannot keep an old Play/LB decision.
const contextRequests = new Map();
function fetchHubContext(contextUrl = hubContextUrl()) {
  const url = new URL(contextUrl, window.location.origin);
  url.searchParams.set('shortcuts', '1');
  const requestUrl = url.toString();
  const headers = hubHeaders();
  const key = `${requestUrl}|${headers['X-Hub-Token'] || ''}`;
  if (!contextRequests.has(key)) {
    const request = Promise.resolve().then(() => fetch(requestUrl, { headers }))
      .then(async response => {
        if (!response.ok) throw new Error(`Game context request failed: ${response.status}`);
        return response.json();
      }).finally(() => contextRequests.delete(key));
    contextRequests.set(key, request);
  }
  return contextRequests.get(key);
}

function useHubGameLinks({ contextUrl = hubContextUrl(), currentGameKey, playerName = '' } = {}) {
  const [context, setContext] = React.useState(null);
  const [failed, setFailed] = React.useState(false);
  React.useEffect(() => {
    let active = true;
    const refresh = async () => {
      try {
        const data = await fetchHubContext(contextUrl);
        if (active) { setContext(data.games || {}); setFailed(false); }
      } catch (error) {
        if (active && error.name !== 'AbortError') { setContext(null); setFailed(true); }
      }
    };
    const onVisible = () => { if (document.visibilityState === 'visible') refresh(); };
    refresh();
    window.addEventListener('focus', refresh);
    document.addEventListener('visibilitychange', onVisible);
    const timer = window.setInterval(refresh, 60000);
    return () => {
      active = false;
      window.clearInterval(timer);
      window.removeEventListener('focus', refresh);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [contextUrl]);
  const links = Object.values(context || {}).filter((entry) => {
    if (entry.key === currentGameKey) return false;
    try { return new URL(entry.play_url).origin !== window.location.origin; } catch { return false; }
  }).map((entry) => {
    const played = entry.leaderboard_ready === true;
    const target = new URL(played ? entry.leaderboard_url : entry.play_url);
    if (playerName) target.searchParams.set('player_name', playerName);
    return { key: entry.key, name: entry.name || entry.key, letter: entry.badge, color: entry.accent, played, href: withHubToken(target.toString()) };
  });
  return { links, ready: context !== null, failed };
}

// Use the Hub destination supplied by the game, including its local development URL.
function mountFamilyHubLink(href) {
  if (!href) return;
  let masthead = document.querySelector('.pp-family');
  if (!masthead) {
    document.body.insertAdjacentHTML('afterbegin', familyTitleBar());
    masthead = document.body.firstElementChild;
  }
  if (masthead.querySelector('.pp-family-hub-link')) return;
  const link = document.createElement('a');
  link.className = 'pp-family-hub-link';
  link.textContent = 'Games Hub';
  link.href = withHubToken(href);
  link.referrerPolicy = 'no-referrer';
  masthead.appendChild(link);
}

function CompactNavigation({ homeHref }) {
  return h('nav', { className: 'pp-game-compact-nav', 'aria-label': 'Game navigation' },
    window.location.pathname !== '/leaderboard' && h('a', { href: '/leaderboard' }, 'Leaderboard'),
    window.location.pathname !== '/how-to-play' && h('a', { href: '/how-to-play' }, 'How to play'),
    homeHref && h('a', { href: withHubToken(homeHref) }, 'Games Hub')
  );
}

function HubGameShortcuts({ currentGameKey, contextUrl, playerName = '', homeHref, homeLabel = '← Games Hub' }) {
  const { links, failed } = useHubGameLinks({ contextUrl, currentGameKey, playerName });
  return h(React.Fragment, null,
    h('nav', { className: 'pp-game-header-links', 'aria-label': 'Games' },
      links.map((link) => h('a', { key: link.key, href: link.href, className: 'pp-game-link', 'aria-label': link.name + (link.played ? ' leaderboard' : ' play'), 'data-game': link.key, style: { '--pp-link-color': link.color } },
        h('b', null, link.letter), h('span', null, link.played ? 'LB' : 'Play')
      )),
      failed && h('span', { role: 'status' }, 'Game shortcuts unavailable. Open Games Hub to continue.')
    ),
    homeHref && h('div', { className: 'pp-game-header-home' },
      h('a', { className: 'pp-game-home-link', href: withHubToken(homeHref) }, homeLabel)
    )
  );
}

function GameHeader({ game, compact = false, currentGameKey, homeHref, homeLabel = '← Games Hub', title = '', contextUrl }) {
  return h('header', { className: 'pp-game-header', style: { '--pp-accent': game.accent } },
    h('div', { className: 'pp-game-header-top' }, h(GameBrand, { game, size: 'header' }), title && h('h1', null, title)),
    compact ? h(CompactNavigation, { homeHref }) : h(HubGameShortcuts, { currentGameKey: currentGameKey || game.key, homeHref, homeLabel, contextUrl })
  );
}

function DateSelector({ dateLabel, onPrevious, onNext, onToday, showToday = false, disabled = false }) {
  return h('div', { className: 'pp-date-selector' },
    h('button', { type: 'button', disabled: disabled || !onPrevious, onClick: onPrevious }, 'Prev'),
    h('strong', null, dateLabel),
    h('button', { type: 'button', disabled: disabled || !onNext || (Boolean(onToday) && !showToday), onClick: onNext }, 'Next'),
    showToday && h('button', { type: 'button', disabled, onClick: onToday }, 'Today')
  );
}

function PrePlayBanner({ game, playHref, howToPlayHref }) {
  return h('div', { className: 'pp-preplay-banner', style: { '--pp-accent': game.accent } },
    h('div', { className: 'pp-preplay-message' }, h('strong', null, '🔒 Today\'s results are hidden until you play.')),
    h('div', { className: 'pp-preplay-actions' },
      playHref && h('a', { className: 'pp-preplay-primary', href: playHref }, 'Play Now'),
      howToPlayHref && h('a', { className: 'pp-preplay-secondary', href: howToPlayHref }, 'How to Play')
    )
  );
}

function AlreadyPlayedPage({ game, title = 'You already played today!', message = 'Come back tomorrow for a new puzzle.', detail = '', icon = '✅', leaderboardHref, homeHref }) {
  return h('main', { className: 'pp-status-page', style: { '--pp-accent': game.accent } },
    h('div', { className: 'pp-status-container' },
      h('section', { className: 'pp-status-card' },
        h(GameBrand, { game, size: 'header' }),
        h('div', { className: 'pp-status-message' },
          h('h1', null, h('span', { className: 'pp-status-icon', 'aria-hidden': 'true' }, icon), title),
          message && h('p', null, message),
          detail && h('p', { className: 'pp-status-detail' }, detail),
          h('div', { className: 'pp-status-actions' },
            leaderboardHref && h('a', { className: 'pp-status-primary', href: leaderboardHref }, 'View Leaderboard'),
            homeHref && h('a', { className: 'pp-status-secondary', href: withHubToken(homeHref) }, 'Games Hub')
          )
        )
      )
    )
  );
}

function LeaderboardFooter() {
  return h('footer', { className: 'pp-leaderboard-footer' }, 'PrecisionPros Games');
}

function LeaderboardPanel({ game, subtitle, dateSelector, children }) {
  return h('section', { className: 'pp-leaderboard-panel' },
    h('p', { className: 'pp-leaderboard-subtitle' }, subtitle),
    dateSelector,
    children
  );
}

function LeaderboardFrame({ game, title = 'Leaderboard', links = [], currentGameKey, dateSelector, showPrePlayBanner = false, playHref, howToPlayHref, children }) {
  return h('main', { className: 'pp-leaderboard-page', style: { '--pp-accent': game.accent } },
    h('div', { className: 'pp-leaderboard-container' },
      h(GameHeader, { game, title, links, currentGameKey }),
      dateSelector,
      showPrePlayBanner && h(PrePlayBanner, { game, playHref, howToPlayHref }),
      children,
      h(LeaderboardFooter)
    )
  );
}

module.exports = { ...require('./practice-page'), HowToPlayPage: require('./how-to-play-page'), OpeningPage: require('./opening-page'), OpeningChoices: require('./opening-choices'), mountFamilyHubLink, CompactNavigation, HubGameShortcuts, useHubGameLinks, AlreadyPlayedPage, GameBrand, GameHeader, DateSelector, PrePlayBanner, LeaderboardFooter, LeaderboardPanel, LeaderboardFrame, formatLeaderboardDate, getHubToken, hubHeaders, fetchHasPlayedToday, fetchGameStatuses };
