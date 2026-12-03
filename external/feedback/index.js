// feedback: haici/feedback <text> <protocol>/<action> [<argument>...] at a
// URI: feedback on a command, recorded in the request log, the command not
// executed (README.md beside it).
import { asWritten } from 'mrepo-base-request'

// form: the haici/feedback request, `--flags feedback <text>` rewritten
// into it: its URI the command's, its arguments the text, then the
// command's <protocol>/<action> and arguments, its flags the others
// written with it.
// log: feedback, at info, `<command>: <text>` (stored as
// haici.feedback.feedback: what haici/read finds)
export async function feedback (exec, { uri = ['.'], args = [], flags = {} }) {
  const [text, first, ...given] = args
  if (typeof text !== 'string' || !text.trim()) throw new Error('missing argument: text (the feedback, then the command it is on)')
  if (typeof first !== 'string' || !/^[a-z][a-z0-9-]*(\/[a-z][a-z0-9-]*)?$/.test(first)) throw new Error('missing argument: command (<protocol>/<action> [<argument>...])')
  const protocols = exec.runtime.protocols ?? {}
  const [protocol, action = protocols[protocol]?.default ?? null] = first.split('/')
  // the command as its writer would type it: its URI at its layer, its
  // flags as written
  const on = asWritten({ protocol, action, uri, args: given, flags }, protocols)
  // the store: this request's record (or the request it runs inside), the
  // entry its log keeps
  exec.log('info', 'feedback', `${on}: ${text}`)
  return `Feedback on ${on} recorded: request ${Number(exec.id)}. To read it back: haici/read .`
}
