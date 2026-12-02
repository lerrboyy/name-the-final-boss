# After the Credits — Name the Final Boss

[![Competition](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)
[![Rank](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/lerrboyy/name-the-final-boss/rank.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)
[![Reward](https://make.fun/badge/u-shino-name-the-final-boss-bba81f6d/lerrboyy/name-the-final-boss/reward.svg)](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d)

My entry for the [Name the Final Boss](https://make.fun/bounty/u-shino-name-the-final-boss-bba81f6d) bounty on make.fun.

## The name

**After the Credits**

The boss you meet when the story is already over: the credits have rolled, the screen has gone quiet, and something is still there. Three words, no title, no dark lord, no void — just the moment after the end.

## How it works

`main.ts` (Node stdlib only) writes the boss name — and nothing else — to `/output/entry.txt`: 17 characters, a single line, no trailing newline. It first validates the name against the bounty gate (1–60 characters, not only whitespace, single line) and fails loudly if the name ever breaks those rules. It clears only the contents of the output directory, never the directory itself.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

A local run can point elsewhere so it never touches a shared `/output`:

```sh
OUTPUT_DIR=/tmp/out node main.ts
```

## License

MIT
