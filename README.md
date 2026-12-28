# Ergotherapie in Köln

Acta Est Ergotherapie im Agnesviertel, direkt am Ebertplatz.

## Website structure

The site is served as static HTML from the `gh-pages` branch. The active base stylesheet is `css/style.css`, which includes Bootstrap 4 and later site rules. It is the maintained source for base styles; the obsolete SCSS/Gulp pipeline has been removed. Edit the CSS files directly.

- `css/praxis-shared.css`: shared subpage header and contact controls.
- `css/*-page.css`: page-specific layout and content styles.
- `js/navigation.js`: the small mobile navigation toggle. The FAQ and story menus use native `<details>` elements.
- `js/analytics-consent.js`: analytics consent, separate from navigation.

The home form posts to the Supabase `contact-inbox` Edge Function. Coordinate changes to form field names or values with that function and its database RPC before publishing. Do not send real patient data during testing.

Files with no commit since before 28.12.24 were removed from the current branch after checking references from the active site. Their history remains in Git. External URLs that point directly to removed assets may need redirects if they are still in use.
