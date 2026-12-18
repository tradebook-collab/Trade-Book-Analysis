# Trade Book Analysis — API-only v4.0.3

A standalone, mobile-first website that reads trading records from the existing TradeBook Cloud Data API and creates four downloadable PDF reports. It is a separate project and does not modify the TradeBook journal website or its IndexedDB data.

## The first screen in this build

There are exactly three controls: **TradeBook Read-only API Key**, **Language**, and **Analysis**. The API key is a `tbk_live_...` key created in TradeBook. The key remains in memory only and is cleared when the session is reset.

## Data connection

The app calls `https://tradebook-data-api.tradebook2009.workers.dev` with the key in the `Authorization: Bearer` header. It reads only `/v1/trades`, the currently supported TradeBook Cloud Data API dataset. Broker and report details are calculated only from fields present in trade records. It follows the Worker's cursor pagination up to the app's safe 10,000-record cap. It does not call the AI model service.

The analysis is performed locally in the browser using available TradeBook fields. It preserves the manually recorded Win/Loss result and never derives that label from P&L. Missing values are not invented. Reports are Intraday, Swing, Long-Term, and Combined. Ten report languages are included.

## Important deployment check

This is a complete replacement build. Extract the ZIP and upload **all seven items** at the root of the exact GitHub repository configured under **Settings → Pages**. Replace existing files with these versions; do not upload the ZIP itself as the website source. The root should contain `index.html`, `app.js`, `styles.css`, `service-worker.js`, `manifest.webmanifest`, `README.md`, and `.nojekyll`.

After deployment, open the same GitHub Pages URL and check the footer: it must show **BUILD 4.0.3**. The first page must show the label **TradeBook Read-only API Key**. If the footer still does not show BUILD 4.0.3, GitHub Pages is still serving an older deployment or the files were uploaded to a different repository/folder; repeatedly closing browser tabs will not fix a deployment-path mismatch.

If BUILD 4.0.3 appears but older content remains, use Chrome site settings for that exact site to clear its stored data/service worker once, then reload. The v4 service worker uses a new cache name, deletes earlier Trade Book Analysis caches on activation, and uses network-first fetching while online.

## Hosting and security

The supplied Worker reference allows the origin `https://tradebook-collab.github.io`. This includes repository paths hosted under that origin. A different domain requires the Worker CORS allow-origin to be configured for the exact domain. Keep the API key out of source code and repository files. Because this static build sends the key directly from the browser to the TradeBook Worker, use it only on a trusted device and trusted site. A public multi-user service should proxy API calls through a secured backend.

## Verification

The project should be checked with the following after extraction: JavaScript syntax, manifest JSON, no upload input in HTML, no obsolete import wording or code in app.js, API pagination, record normalization, grouping, totals, manual Win/Loss preservation, and 40 report HTML variants (four report types × ten languages). A real API-key live request is not claimed by the local test suite; it must be verified against the deployed Worker using the user's own key.


## Build 4.0.3 cache refresh

This build increments the asset URLs, service-worker script URL, and cache name to force browsers to check the newly deployed API-only files. After replacing the files on the configured GitHub Pages branch/folder and confirming the deployment, open the site in a private/incognito tab. If the normal tab still shows the previous file-upload screen, clear site data for the exact `tradebook-collab.github.io` site (including its service worker) and reload.


## Build 4.0.3 PDF corrections

The PDF render stage is sized to the A4 printable width with page margins accounted for. A single-trade sample does not display Profit Factor. The report preparation date is formatted in the India time zone (Asia/Kolkata). The manually recorded Win/Loss result remains independent from calculated P&L.
