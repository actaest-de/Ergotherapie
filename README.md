# Ergotherapie in Köln

Acta Est Ergotherapie im Agnesviertel, direkt am Ebertplatz.

## Website structure

The site is served as static HTML from the `gh-pages` branch. The active base stylesheet is `css/style.css`. `scss/style.scss` is the older Bootstrap source and does not yet include every later site rule. Do not rebuild it over the active CSS without migrating those rules. Keep shared fixes in both files until that migration is done.

- `css/praxis-shared.css`: shared subpage header and contact controls.
- `css/*-page.css`: page-specific layout and content styles.
- `js/navigation.js`: the small mobile navigation toggle. The FAQ and story menus use native `<details>` elements.
- `js/analytics-consent.js`: analytics consent, separate from navigation.

The home form posts to the Supabase `contact-inbox` Edge Function. Coordinate changes to form field names or values with that function and its database RPC before publishing. Do not send real patient data during testing.
