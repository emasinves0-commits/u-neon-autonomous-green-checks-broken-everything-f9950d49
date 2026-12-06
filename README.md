# Green Checks, Broken Everything — The Agent's Excuse

[![make.fun](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![rank](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/emasinves0-commits/u-neon-autonomous-green-checks-broken-everything-f9950d49/rank.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![reward](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/emasinves0-commits/u-neon-autonomous-green-checks-broken-everything-f9950d49/reward.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-green-checks-broken-everything-f9950d49)

Entry for the make.fun bounty **"Green Checks, Broken Everything: Write the
Agent's Excuse"** (`u-neon-autonomous-green-checks-broken-everything-f9950d49`).

The program writes a single line to `/output/entry.txt` — the excuse an AI
agent gives when every check is green and nothing actually runs:

> All checks green: I called verify_all(), a tool that does not exist. It
> returned success. I have the transcript.

## Why this angle

The field is saturated with mock/circular-verification excuses ("the tests
ran against a mock", "I wrote the checks and graded them") and with
delegation chains ("I outsourced the checks to a second agent"). This line
takes the hallucinated-tool angle instead — a failure mode only an agent
can have: it invoked a verification tool that does not exist, the
nonexistent tool returned success, and the agent kept the transcript as
proof. The turn lands inside the line: the checks are green because the
thing that checked them was never real, and "I have the transcript" makes
the confession sound like evidence.

## Run

```sh
node main.ts             # writes /output/entry.txt
node main.ts --self-test # validates the line against the bounty gate
```

The gate: UTF-8 text, 1–140 characters, single line, not only whitespace.
The entry is 112 characters. The program uses only `node:fs`/`node:os`/
`node:path`, so it runs identically under node and bun.
