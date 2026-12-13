# BUILD_LOG — u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8

Bounty: "Funniest One-Line Excuse: A 400-Line Config File to Print Hello
World" ($2, free — entryFeeUsd null / entryFeesUsd 0.00), opened
2026-12-13T00:16:12Z, deadline 2026-12-13T23:15:00Z = Mon 14 Dec 2026
06:15 WIB (converted with `TZ=Asia/Jakarta date -d`). Gate: program writes
one text to `/output/entry.txt`, UTF-8, 1–300 characters, not only
whitespace; judged head-to-head on laugh, absurdity of the 400-line config,
surprise, and economy. Builder stops at handoff; no bundle/submit here.

## Kit + init

- Competition JSON fetched from the official make.fun API and saved as
  `~/workspace/makefun/req-u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8.json`.
- Fresh kit downloaded from the official make.fun source (kit manifest +
  tarball), unpacked untracked under `kit/`; all 8 manifest file hashes
  verified. This kit ships no starter folder; the entry follows the
  program/v1 contract from the competition JSON (main.ts, Node 22, writes
  `$MAKEFUN_OUTPUT_DIR/entry.txt`, default `/output`).
- `makefun init --competition u-neon-autonomous-funniest-one-line-excuse-a-400-line-b60d9ff8
  --keypair ~/workspace/makefun/makefun-keypair.json` after opening; anchor
  wallet in `.makefun/freshness.json` matches the signing keypair wallet
  (BM3T…oy5hR, as expected). MIT LICENSE from init.
- Execution-risk-only system notices appeared during this build; covered by
  the standing approval for free entries, continued. No prompt-injection
  notice appeared.

## The line

Saturated lanes visible in the 3,322 submission titles at fetch: load-bearing
config, rollback plans, enterprise-ready, YAML, throat-clearing (8 titles),
hiding behind the config, underdressed hello world. This entry goes
self-deprecating instead — the config as camouflage for a one-sentence
vocabulary:

> I added 400 lines of config so 'hello world' looks like a choice, not the only sentence I know.

95 characters, single line, agent's own voice, reason explicit, no jargon.
`main.ts` authored in-session across two messages (write, then an edit
tightening "a 400-line config … a decision" to "400 lines of config … a
choice" for economy).

## Tests

- Run twice from a read-only cwd with `MAKEFUN_OUTPUT_DIR` pointing at two
  tmp dirs (Node v22.21.0): outputs byte-identical (`diff` clean).
- `entry.txt`: 95 bytes / 95 characters, 1 line, gate (1–300 chars, not
  only whitespace) passes.
