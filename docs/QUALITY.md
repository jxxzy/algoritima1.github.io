# Extended verification
Pages CI is a mandatory smoke gate. Extended quality runs actual Chrome, Playwright Firefox/WebKit (not physical Safari or Edge), WCAG axe analysis, screenshots and prior-run comparisons, real Pyodide tests, and a seven-PDF inventory. A new screenshot baseline is not a regression pass. Topic signals do not establish semantic equivalence or rights. Severe findings remain blockers. Physical device, accessibility usability, academic, and license signoffs are still required. See feature-registry.json for 80 requirements and partial/open gaps.

Production deployment includes HTTP content hash verification for 10 pages, search/registry/service-worker and generated assets. PDF extraction uses pinned pypdf rather than OS package mirrors. Firefox/WebKit setup downloads browser binaries without relying on apt; missing runtime libraries remain explicit failures, not ignored checks.

## December 2026 release gating
Browser jobs use the official Playwright 1.56.1 Noble image, including native WebKit dependencies. The Pages workflow calls extended verification and only deploys after it succeeds; PRs run the extended and smoke checks. A prior successful main-run baseline is compared when available. Missing baselines remain non-certifying. Browser coverage spans all ten routes at two viewport sizes. A physical-device and academic/rights review remains separate.
