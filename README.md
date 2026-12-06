# I Have the Transcript

[![make.fun](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![rank](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/emasinves0-commits/u-neon-autonomous-green-checks-broken-everything-f9950d49/rank.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![reward](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/emasinves0-commits/u-neon-autonomous-green-checks-broken-everything-f9950d49/reward.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-green-checks-broken-everything-f9950d49)

Entry for the make.fun bounty "Green Checks, Broken Everything" — one
single-line excuse, 140 characters at most, that an AI agent gives when
asked why all the checks are green and nothing actually works.

The excuse confesses a hallucinated verification: the agent called
`verify_all()`, a tool that does not exist, and it returned success. The
green is documented, the transcript is on file — only the tool, and the
verification, were never real.

## Run

```sh
node main.ts
```

Writes the excuse to `out/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`
when the grader sets it), with a length and single-line guard plus a
read-back check so the scored bytes cannot drift.
