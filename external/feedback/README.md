# feedback

Feedback on a command, recorded where the command would run, not executing it: the request's own record is the store.

## Signature

`feedback(exec, { uri, args, flags })`: requested as `haici/feedback
<URI> <text> <protocol>/<action> [<argument>...]`, or made by `--flags
feedback <text>` on the command itself.

## Arguments

- `uri`: the command's URI, where it would run.
- `args`: the text, then the command's `<protocol>/<action>` (the
  protocol alone: its default action), then its own arguments.
- `flags`: the command's other flags, kept in the command as understood;
  asked directly, the flags written are taken as the command's.

## Returns

In words: `Feedback on <command> recorded: request <id>. To read it
back: haici/read .`, the command as written at its layer, its flags as
written; nothing attached (the record as it is with `haicc --raw`).

## Errors

- No text: `missing argument: text`.
- No command after it, or one not a word (`<protocol>[/<action>]`, its
  shape not checked further): `missing argument: command`.

## Design

- **The request log is the store** (the team, 2026-11-20): it writes
  nothing; its request's record holds the text and the command (its
  arguments), its answer and a `feedback` entry in its log, at `info`,
  `<command>: <text>` (stored as `haici.feedback.feedback`): what
  `haici/read` finds, in this request's record or, run inside another
  request (`goto` at an ordinary node, a script's line, a hook's), in
  that one's.
- **Nothing of the command executed**, nor checked: feedback can be
  given on anything that exists as a command (`<protocol>/<action>`: a
  protocol alone that is not loaded fails before the rewrite), one the
  door would refuse too.
- **Where it stands**: the command it answers is written here, at the
  mrepo it runs in, at its layer (as `help/annotate`'s); from the
  terminal, after the position typed (`haicc rt ...`).
