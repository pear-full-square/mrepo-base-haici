# mrepo-base-haici

The mrepo haici protocol: human ai continuous improvement; feedback on a command, recorded in the request log.

`--flags feedback <text>` on a command makes it `haici/feedback` at the
same URI (`mrepo-base-request`, the flag `feedback`): recorded by the
mrepo the command would have run in, nothing of it executed; its
request's record is the store. Offered by `haiccing/base-package-haici`.

## Links

- [external](external/)
- [test](test/)

## Commands

```
haicc host crud/read swarms --flags feedback the list is empty, a swarm was expected
haicc host haici/feedback swarms "the list is empty" crud/read
haicc host crud/read "done/*[@offset=<id>]" --flags layer=request
haicc host crud/read "done/*[value/value/protocol='haici']" --flags layer=request
```

## Design

- **Feedback is a rewrite** (the human, 2026-11-20): the command the
  flag is on is not executed; it becomes `haici/feedback`, its arguments
  the text, then the command's. Feedback "can be supplied on anything
  that exists as command".
- **KISS, from the request log**: "don't do too much up front"; it keeps
  nothing but its own request's record, and answers with its id.
- **Reported locally, picked up from any mrepo** (the human,
  2026-11-23): "feedback only needs reporting locally, request log
  processing will raise it with the feedback loop irrespective of the
  mrepo where the feedback was made". Any process may leave feedback
  anywhere as part of its execution; nothing is sent on to a central
  place.
- **Brought over, stage 1** (the human, 2026-12-03: "Go ahead"; "Put it in it's own package"): `feedback` on today's
  runtime, the flag and the direct form; the loop (the request log read,
  findings, proposals) later, each a design of its own.
- **The direct form's URI is the command's** (the same): `haici/feedback
  <URI> <text> <protocol>/<action> ...`, where the command would run, as
  `help/annotate`'s; a position reached by a hop (`haicc docs
  haici/feedback . "<text>" info/get`).
- **Its answer in words**, no type (the same; nothing acts on its
  fields): `Feedback on <command> recorded: request <id>.`, then `To read
  it back: <command>`; the record as it is with `haicc --raw`.

## Tests

- `brittle-bare test/*.test.js` (Bare installed): feedback on an execution written for it: recorded, nothing written, its answer; no text, no command; each test by its name in [test/](test/).
