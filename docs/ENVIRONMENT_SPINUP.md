# Conversion Script — Environment Spinup

> **Status:** ACTIVE
>
> **Created:** 2026-08-26
> **Last updated:** 2026-10-21
>
> **Implemented in:** conversion-script

## Overview

There is no environment to spin up. `conversion-script` is a single-file GTM
Community Template with no server, no database, no queue, and no cloud
service of its own — it ships as static text (`template.tpl` +
`metadata.yaml`) that Google's GTM Community Template Gallery ingests
directly from this repo on push to `master`. The only runtime is the
merchant's own GTM container in their browser, and the external service it
talks to is `https://monitor.tapper.ai/bundle.js` (owned by the `tracker`
repo, not this one).

## Local development

```bash
git clone git@github.com:tapperai/conversion-script.git
cd conversion-script
pnpm install   # no dependencies today; installs nothing beyond package.json
pnpm test      # scripts/validate-template.js + scripts/run_template_tests.mjs — see docs/TESTING.md
```

No env vars, no services to start, no ports.

## CI/CD

`.github/workflows/tests.yml` (CI standard 2026-10-17; job and required check
`Validate template.tpl (pre-deploy gate)`, `ubuntu-24.04-arm`, 5-minute timeout)
runs `pnpm test` on every ready PR targeting `master`, in every gate mode
(`actions/checkout` with `fetch-depth: 0` so the validator can verify
`metadata.yaml`'s sha is reachable, then `actions/setup-node` at Node 20).
`CI gate` runs beside it and is always skipped (a PR run is mode `NONE`).
The ruleset `required-checks` on `master` is disabled, so never merge on red.
Draft PRs run nothing. There is no merge queue and no push run. GitHub starts
no other test run: no dispatch, no label run, no nightly. CI does not deploy anything — publishing to the Community Template
Gallery happens on Google's side, keyed off a new `metadata.yaml`
`versions[]` entry on `master`, not a CI step in this repo. See `docs/SPEC.md` → "Operational Procedures" for the
release (two-commit) procedure.

## Secrets & Configuration

None. No API keys, database URLs, or Secret Manager entries are used by this
repo or its CI workflow.

## Verification

`pnpm test` exiting 0 is the full health check for this repo — there is no
running service to probe.

## CI detail (moved from CLAUDE.md)
CI: `.github/workflows/tests.yml`, job `Validate template.tpl (pre-deploy gate)` (about 10 s) runs on every ready PR next to `CI gate` (always skipped). It is the only test run GitHub starts. Do not merge on a red pre-deploy check. `pnpm run test:changed` (`scripts/test-changed.mjs`; `-- --list`, `-- --base <ref>`) runs `pnpm test` (`scripts/validate-template.js`, then every `___TESTS___` scenario via `scripts/run_template_tests.mjs`) unless the change is prose only.
Release steps: commit the `template.tpl` change, read `git rev-parse HEAD`, then commit the new first `versions[]` entry in `metadata.yaml` pointing at it (README "Releasing (maintainers)"); both commits ride in one PR.
