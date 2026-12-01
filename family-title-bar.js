// Rendered by the page template so the brand is present before the game starts.
const mark = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 14 24" class="pp-family-mark" width="19" height="32" aria-hidden="true" focusable="false">
  <rect x="0" y="0" width="4" height="4" rx="0.45" fill="#4CAF50"/>
  <rect x="5" y="0" width="4" height="4" rx="0.45" fill="#2563EB"/>
  <rect x="10" y="0" width="4" height="4" rx="0.45" fill="#EA580C"/>
  <rect x="0" y="5" width="4" height="4" rx="0.45" fill="#0F766E"/>
  <rect x="10" y="5" width="4" height="4" rx="0.45" fill="#4CAF50"/>
  <rect x="0" y="10" width="4" height="4" rx="0.45" fill="#59646E"/>
  <rect x="5" y="10" width="4" height="4" rx="0.45" fill="#644A83"/>
  <rect x="10" y="10" width="4" height="4" rx="0.45" fill="#996128"/>
  <rect x="0" y="15" width="4" height="4" rx="0.45" fill="#963455"/>
  <rect x="0" y="20" width="4" height="4" rx="0.45" fill="#F4CF32"/>
</svg>`;

function familyTitleBar({ hub = false } = {}) {
  const nameTag = hub ? 'h1' : 'span';
  return `<div role="banner" class="pp-family${hub ? ' pp-family-hub' : ''}">
  ${mark}
  <div><${nameTag} class="pp-family-name">PrecisionPros Games</${nameTag}>
    <span class="pp-family-tagline">What’s your game today?</span></div>
</div>`;
}

module.exports = familyTitleBar;
