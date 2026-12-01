const React = require('react');
const h = React.createElement;

function LockedLeaderboard({ game, playHref = '/', message = 'Finish your round to see the standings.' }) {
  return h('section', { className: 'pp-locked-leaderboard', style: { '--pp-accent': game.accent } },
    h('h2', null, 'Today’s results'),
    h('p', null, message),
    h('a', { href: playHref }, 'Go to today’s puzzle'));
}

module.exports = LockedLeaderboard;
