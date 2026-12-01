# PrecisionPros Game UI

Shared React components and styles used by the PrecisionPros game frontends.

## Purpose

Keep game branding, status pages, buttons, and responsive layout consistent. Game-specific behavior stays in each game repository; reusable presentation and routines belong here.

## Daily opening page

Use `OpeningPage` for a fresh daily puzzle. Supply the game brand, a short tagline,
the puzzle date, a one-sentence objective, the timing or scoring consequence,
and the game's existing Start or Resume control. The component supplies How to
play and Leaderboard. Use `OpeningChoices` for a mode or difficulty picker,
with one primary action for the selected puzzle. Keep the date alone in the upper-right corner.
For a published rating or special rule, pass one `highlight` with a bold `title`,
a one-sentence `description`, and an optional meaningful `icon`. The shared
card places it below the objective. Omit it on ordinary, unrated days.
Explain selectable modes inside the choices themselves.
Keep signed-in account controls and standings outside the opening card.

## Family title bar

Render the title bar once in the page shell, above the game root. The title bar
bundles the GridPro mark, family name and tagline. React Scripts templates use
`<%= require('@precisionpros/game-ui/family-title-bar')() %>`. For a static
or Django page, render the same module during the frontend build. The shared
UI stylesheet includes the title-bar styles. A shell using only the title bar
can import `@precisionpros/game-ui/family-title-bar.css` directly.

Call `mountFamilyHubLink(hubUrl)` in the game entry point to keep the player's
signed-in link. This also inserts the standard title bar when a new game’s
page shell has no banner yet. The Hub landing page uses `{ hub: true }` for its larger heading.

## Headers for new games

| Player screen | Header and navigation |
| --- | --- |
| Start or difficulty selection, active puzzle, pause, resume, practice and in-game results | Use the shared `GameBrand` in a compact game header. EventPro’s play screen pairs the badge and wordmark with How to Play, the game’s Leaderboard and a signed-in Games Hub link. Keep the board and its controls close to this header on phones. |
| How to Play | Use the game header and put the instructions title in the page content. |
| Leaderboard | Use the shared leaderboard layout and its titled `GameHeader`. The full row of cross-game Play/LB shortcuts comes from the Hub. |

Choose the header by screen when several screens share a template or URL. Before launch, enter from the signed-in Hub and compare **play with play** and **leaderboard with leaderboard** on desktop and phone. Start a real board, pause and resume it where supported, and follow the header links. Check that gameplay has its compact navigation, the leaderboard shows the Hub shortcuts, and returning to the Hub keeps the session.

## Release procedure

1. Run the package tests/build checks in each consuming game.
2. Commit and push the shared change.
3. Create and push a version tag such as `v0.3.0`.
4. Update each consumer's package dependency and lockfile.
5. Build and deploy each affected game.

## Hub-owned shortcuts (v0.3.0)

`GameHeader` and `LeaderboardFrame` now render `HubGameShortcuts` using the Hub's
`/api/games/context/` response. Game membership, ordering, badges, colors, play
URLs, leaderboard URLs and `leaderboard_ready` come from the Hub registry.
Legacy `links` props are ignored. New games require a Hub registry change only.
Custom page headers should use `HubGameShortcuts`, not maintain another list.

Set `REACT_APP_HUB_API_URL` to the Hub API root, or pass `contextUrl` to the
shortcut component/header. The Hub token is retained on every destination.
The current game is excluded by key and origin. Context refreshes on return to
the page and every minute; unavailable context leaves Home available and shows
an explicit message instead of guessing status from local data.

v0.3.1 requests `games/context/?shortcuts=1`: the Hub returns the same registry
and authoritative daily state, including live-status fallback, while omitting
unrelated honors and leaderboard calculations. Status consumers and headers
share in-flight requests per URL and authentication token. Responses are not
kept in a client cache, so a new request after completion sees current state.
