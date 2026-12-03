# 0001 A release is a metadata entry and a merge commit

Status: ACTIVE
Date: 2026-12-01 (recorded today; the rule is older and lives in `CLAUDE.md` "Release")

## Context
The GTM Community Template Gallery serves the commit named by the first `versions[]` entry of `metadata.yaml` on `master`, not HEAD.
This repo is public, so a sha that does not exist, or one lost to a squash, breaks the listing.

## Decision
A release is a new first `versions[]` entry in `metadata.yaml` pointing at the commit that changed `template.tpl`. Both commits ride in one
PR and merge with a MERGE commit (`gh pr merge <n> --merge`) so the named sha survives. Never name a sha that does not exist.
Nothing deploys otherwise.

## Why
The entry is what the Gallery reads, so it is the one thing that must be true. Squash or rebase merges rewrite the sha the entry names;
that alternative is off.
