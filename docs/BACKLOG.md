# Backlog

Living list of every TODO the user has called out. When the user mentions
something new, capture it here as a one-line technical paraphrase before
starting work: never verbatim, never customer names, rates, domains or
operator quotes (this is a public repo; see the public-repo rule in
CLAUDE.md). When something
lands, delete its entry in the same PR (git history keeps it).

Categories:

- **P0 — open**: explicitly asked, not shipped yet.
- **P0 — needs verification**: code says done but never end-to-end checked
  with the user; treat as suspect until verified.
- **P1 — open**: asked-for but lower urgency, or feature-parity items the
  user wants but hasn't blocked on.
- **P2 — open**: nice-to-have, future parity, deferred.
- **Dropped**: asked for, deliberately not shipped, with the rationale.

---

## P0 — open

(Explicitly asked, not shipped yet. Add new items here as the user mentions
them. Each item should have enough context to pick up cold.)

- Confirmation-page placement guidance in the tag editor (a LABEL parameter plus help text on Conversion Value and Order Value saying to fire the tag on the order confirmation page only, never on a landing page): open, not started. Editor text only, no runtime change. Needs a `template.tpl` change plus a `metadata.yaml` release. Split out of closed PR #3.
- Release the corrected Currency help text (it no longer says an empty currency uses the ad account's currency): `template.tpl` is changed on master, the Gallery serves the old text until a new first `versions[]` entry in `metadata.yaml` names its commit; merge that PR with a MERGE commit.

---

## P0 — needs verification

(Implemented somewhere in the build but the user hasn't manually seen it work.
Walk through each one before claiming done.)

- `additionalFields` table (Name / Value rows built into one object and passed as the 4th argument of `tapper.push`): in `template.tpl` with `___TESTS___` scenarios that `pnpm test` runs, and a differential run over 70,200 no-field input combinations (including named rows with a blank, null or undefined value) showing every call unchanged, but NOT released (no `metadata.yaml` `versions[]` entry naming the merged template commit) and not yet seen in GTM Preview with rows filled in. The receiving side applies the name, type, count and personal-data rules; until it ships, the 4th argument is ignored and the conversion is recorded as it is today. Delete this entry with that release.

- Opt-in `sendOrderIdWithZeroValue` checkbox (send `tapper.push(0, currency, id)` for a zero-value order with a Transaction ID; default off): in `template.tpl` with `___TESTS___` scenarios that `pnpm test` runs, but not released until a `metadata.yaml` `versions[]` entry names the merged template commit, and not yet seen in GTM Preview on a tag with the box ticked (value 0 and the id arriving as a string). Delete this entry with that release.

---

## P1 — open

(Asked-for but lower urgency, or feature-parity items the user wants but
hasn't blocked on.)

---

## P2 — open

(Nice-to-have, future parity, deferred. Each gets its own spec when
prioritized.)

---

## Meta / hygiene

- Keep this file fresh: each new explicit user ask gets an entry **before** I
  start coding it. After it ships and the user confirms, delete it.
- Never silently drop an item — if I push back on scope, note the rationale
  inline.

---

## Dropped

(Asked for, then deliberately not shipped; the rationale stays here.)

- Idempotent bundle loader (closed PR #3): dropped 2026-09-30, not re-landed. `master` already skips `injectScript` when `window.tapper` exists (since the initial release) and de-dupes repeat fires with the `tapper-monitor-script` cache token. PR #3's extra `window.tapperObject` branch added nothing: after a clean bundle run `window.tapper` is defined non-configurable and non-writable, so that branch cannot be reached; after a failed run it would block the second copy that the bundle's load-once guard lets recover (the guard needs a live `window.tapper`).
