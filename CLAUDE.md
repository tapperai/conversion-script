# conversion-script

Single-file GTM Community Template (`template.tpl`). It records Tapper conversions client-side through `tapper.push`.
There is no server and no build. The sandboxed JS lives inside `template.tpl`.

**PUBLIC repo** (the GTM Gallery publishes from it). Everything is world-readable, and the PR edit history stays.
Technical change only:
- No customer names or domains.
- No workspace or protection-script ids.
- No rates, counts or internal table names.
- No quotes from people.

Evidence and the why go in a private tapperai repo.
Never put an internal hostname, project id or instance name in a file, commit message, PR or issue.
`scripts/leak-guard/` is a byte-identical copy of the design-system canon, minus its rules file.
It runs over the checkout in the required validation job with `--redact`.
The rules are never committed here (the file is in `.gitignore`). CI reads them from the repo secret `LEAK_DENYLIST_ENC`.
To run the guard locally, copy the rules file from design-system into `scripts/leak-guard/`. Never commit it.

## Release
A new first `versions[]` entry in `metadata.yaml` on `master` IS the release.
The Gallery serves the commit that this entry names, not HEAD.
Steps (detail: `docs/ENVIRONMENT_SPINUP.md`, README "Releasing (maintainers)"):
1. Commit the `template.tpl` change.
2. Read `git rev-parse HEAD`.
3. Commit the new entry, pointing at that sha.
4. Put both commits in one PR.
5. Merge the PR with a MERGE commit (`gh pr merge <n> --merge`), so that the sha survives.

Never name a sha that does not exist. Nothing deploys otherwise.

## Tests
Local command: `pnpm run test:changed` (`-- --list`, `-- --base <ref>`).
It validates the template and runs every `___TESTS___` scenario. It prints the `Tests: local (...)` trailer.
CI runs the same validation on every ready PR. Do not merge on a red pre-deploy check.
Detail: `docs/ENVIRONMENT_SPINUP.md`.

## Fleet rules (full text: umbrella `CLAUDE.md`)
PRs target `master`. There is no dev branch, and nothing promotes.
Identity, one review per release, approval gate and the config standard come from the umbrella file.
The `Tests:` line is the root index's "Shipping".

## Customer copy
The root index's Product rules apply: copy sells, and there is one sales-wide platform list.
The template's field labels and help text are customer copy.

## Docs
- `docs/SPEC.md`: how the template works now.
- `docs/TESTING.md` and `docs/ENVIRONMENT_SPINUP.md`.
- Decisions in `docs/decisions/` (short, frozen).
- Skill `docs-rule`.

`docs/BACKLOG.md` is the single living list of open asks:
1. Capture a new ask there BEFORE you start.
2. Delete the entry in the PR that ships it.

A deliberate no goes under `## Dropped` with its reason. Unverified code goes under `## P0 - needs verification`.

Engineering standard (what is used where, patterns, docs, order of work): loop `docs/engineering-standard/STANDARD.md`.
