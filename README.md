# mf-cold-email-formula

[![make.fun](https://make.fun/badge/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde.svg)](https://make.fun/bounty/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde)
[![rank](https://make.fun/badge/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde/nusasaputrarama-max/mf-cold-email-formula/rank.svg)](https://make.fun/bounty/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde)
[![reward](https://make.fun/badge/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde/nusasaputrarama-max/mf-cold-email-formula/reward.svg)](https://make.fun/bounty/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde)

One reusable cold-email formula any sales team can copy, fill in the
[bracket] placeholders, and send — an entry for the make.fun competition
[u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde](https://make.fun/bounty/u-jackxyz72-cold-email-formula-any-sales-team-can-send-3d3f9cde).

The formula packs four subject-line variants, a personalized opener
template keyed to a specific trigger, one low-friction call to action
(a one-word reply, with an easy "pass" out), and a polite same-thread
follow-up bump — all inside the 1–1000 character gate.

`main.ts` (Node stdlib only, no dependencies) writes the formula to
`/output/entry.txt`, or to `$ENTRY_OUTPUT` when set.

Run it with:

```sh
node --experimental-strip-types main.ts
# or, with a custom output path:
ENTRY_OUTPUT=/tmp/entry.txt node --experimental-strip-types main.ts
```

MIT licensed; see `LICENSE`.
