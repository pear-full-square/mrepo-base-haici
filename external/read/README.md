# read

The feedback recorded in this mrepo, newest first, from its request log: each its request and what was said.

## Signature

`read(exec)`: requested as `haici/read <URI>`, at any URI: the whole
mrepo's feedback in this stage, whatever the URI.

## Returns

In words: `<n> feedback recorded here, newest first:`, then a line each,
`request <id>: <command>: <text>` (the entry's line whole, not split:
a quoted argument or a text may hold `: `); none: `No feedback recorded
here.`

## Errors

None of its own (happy path).

## Design

- **Found by its entry**: `haici/feedback` writes a `feedback` entry at
  `info` in the log of its request, stored as `haici.feedback.feedback`
  (the execution prefixes the protocol and the action); matched exactly.
  Feedback run inside another request (`goto` at an ordinary node, a
  script's line, a hook's) is in that request's record, found the same.
- **Every record read**: `request/done` through `exec.xpath`, 50 at a
  time; a record that does not read skipped; what is found sorted by its
  request, newest first, a record's entries in the order logged. It grows
  with the history: acceptable on the happy path, the loop's to narrow.
- **Not with crud**: crud is not in every mrepo, and a request record
  read with it is attached by a type the terminal does not read.
