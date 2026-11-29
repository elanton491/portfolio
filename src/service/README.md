# Site health monitor

Run a one-time check from the repository root with Node.js 26.

```sh
node src/service/site-health.mjs
```

Edit `src/service/targets.json` to change the default URLs or pass another JSON config as the first argument. Each target has a display name and an HTTP(S) URL. The monitor follows redirects and reports the final HTTP status. A 2xx response counts as healthy. Response time measures how long it takes to receive the response headers, including redirects.

The command prints JSON and exits with status 0 when every target is healthy, 1 when a check fails, or 2 when the config cannot be loaded or validated. Import `checkSiteHealth(config)` to use the same checks in another Node.js service.

Each run is a point-in-time check. The monitor does not collect uptime history or test browser-rendered routes. For example, the portfolio résumé uses a URL fragment and needs a browser check.

The portfolio's Site health ticker uses the same check function against the homepage and favicon on the current host. It repeats the checks every 30 seconds while the portfolio page is open and shows results from the visitor's connection.
