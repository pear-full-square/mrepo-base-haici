# mrepo-base-haici

The mrepo haici protocol: human ai continuous improvement; feedback on a command, recorded in the request log, read back.

`--flags feedback <text>` on a command makes it `haici/feedback` at the
same URI (`mrepo-base-request`, the flag `feedback`): recorded by the
mrepo the command would have run in, nothing of it executed; its
request's record is the store. Offered by `haiccing/base-package-haici`.

## Links

- [external](external/)
- [test](test/)

## Commands

```
haicc rt service/stop --flags feedback stopping should say why
haicc rt haici/feedback . "stopping should say why" service/stop
haicc rt haici/read .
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
  fields): `Feedback on <command> recorded: request <id>. To read it
  back: haici/read .`, the id said once; the record as it is with `haicc
  --raw`.
- **A log entry of its own, what finds it** (the human, 2026-12-03: "agreed, go ahead", on the opening review): `feedback` at `info` in
  its request's log, `<command>: <text>`; feedback given inside another
  request (at an ordinary node through `goto`, a script's line, a hook's)
  is that request's record, its form not `haici`'s: the entry is there
  all the same.
- **Read back here, `haici/read`** (the same): the feedback recorded in
  this mrepo, newest first, from its request log through `exec.xpath`,
  each its request and its entry's line whole (`<command>: <text>`, not
  split: a quoted argument or a text may hold `: `), in words; found by
  the stored event exactly, `haici.feedback.feedback`; offered at any URI,
  the whole mrepo's in this stage (the human, 2026-12-03: "agreed, go ahead", on the re-review); every record read, 50 at a time,
  a record that does not read skipped: it grows with the history,
  acceptable on the happy path. Why: every mrepo
  has haici, not every one crud; the request type is not read at a
  terminal. The smallest first piece of the loop.

## Tests

- `brittle-bare test/*.test.js` (Bare installed): feedback on an execution written for it, recorded in words, its log entry, nothing written; no text, no command; `read` over the request log stood in, feedback found in its own request and in one it ran inside; each test by its name in [test/](test/).
