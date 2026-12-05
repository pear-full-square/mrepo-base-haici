// The haici actions on an execution written for them: the runtime's view
// (the protocols loaded), its log kept, the request log read through
// exec.xpath stood in (the real query's cases are mrepo-base-execute's).
import test from 'brittle'
import { feedback, read, EVENT } from '../index.js'

const PROTOCOLS = { crud: { default: 'read', actions: { read: { uris: ['**'] }, create: { uris: ['**'] } } } }
function execution ({ protocols = PROTOCOLS, done = [] } = {}) {
  const logged = []
  const nope = () => { throw new Error('written') }
  return {
    id: '1795312345678',
    logged,
    runtime: { protocols },
    put: nope,
    remove: nope,
    log: (level, event, line) => logged.push([level, event, line]),
    xpath: async uri => ({ all: async () => (uri === 'request/done/*' ? done.map(r => ({ content: async () => { if (r === 'garbled') throw new Error('not JSON'); return r } })) : []) })
  }
}

test('feedback: recorded where the command would run, in words: the command as its writer would type it, its request, how to read it back; its entry in the log; nothing written', async (t) => {
  const exec = execution()
  t.is(await feedback(exec, { uri: ['main', 'swarms'], args: ['the list is empty', 'crud/read'] }), 'Feedback on crud/read swarms recorded: request 1795312345678. To read it back: haici/read .', 'in words, the id once')
  t.alike(exec.logged.at(-1), ['info', 'feedback', 'crud/read swarms: the list is empty'], 'its entry: at info, the command and the text (stored as haici.feedback.feedback)')
  t.ok((await feedback(exec, { uri: ['main', 'swarms'], args: ['x', 'crud'] })).startsWith('Feedback on crud/read swarms recorded'), 'the protocol alone: its default action')
  t.ok((await feedback(exec, { uri: ['main', 'x'], args: ['x', 'crud/create', 'a b'], flags: { log: 'debug' } })).startsWith('Feedback on crud/create x "a b" --flags log=debug recorded'), 'its arguments as typed, its other flags kept')
  t.ok((await feedback(exec, { uri: ['request', 'done/*'], args: ['x', 'crud/read'], flags: { layer: 'request' } })).startsWith('Feedback on crud/read done/* --flags layer=request recorded'), 'at another layer: its URI as written there')
  t.ok((await feedback(exec, { uri: ['main', 'x'], args: ['x', 'nope/thing'] })).startsWith('Feedback on nope/thing x recorded'), 'a command the door would refuse: recorded all the same')
  t.ok((await feedback(exec, { uri: ['main', 'x'], args: ['x', 'Crud/read_2'] })).startsWith('Feedback on Crud/read_2 x recorded'), 'any <protocol>/<action> as written: nothing of its shape checked')
})

test('feedback: no text, no command', async (t) => {
  const exec = execution()
  await t.exception(feedback(exec, { uri: ['main', 'x'], args: [] }), /missing argument: text/)
  await t.exception(feedback(exec, { uri: ['main', 'x'], args: ['some text'] }), /missing argument: command/)
  await t.exception(feedback(exec, { uri: ['main', 'x'], args: ['some text', 'two words'] }), /missing argument: command/, 'a command a word: <protocol>[/<action>]')
})

test('read: the feedback recorded here, newest first, found by its entry in whatever order the log gives, the request haici/feedback\'s own or one it ran inside; a record that does not read skipped; none said', async (t) => {
  const entry = line => ({ time: '2026-12-03T10:00:00.000Z', level: 'info', event: EVENT, line })
  const done = [
    { offset: 1, value: { form: { protocol: 'haici', action: 'feedback' }, processing: { log: [entry('crud/read swarms: the list is empty')] } } },
    'garbled',
    { offset: 3, value: { form: { protocol: 'haicc', action: 'goto' }, processing: { log: [{ level: 'verbose', event: 'haicc.goto.executed here', line: 'x' }, entry('service/stop .: stopping should say why')] } } },
    { offset: 2, value: { form: { protocol: 'crud', action: 'read' }, processing: { log: [{ level: 'info', event: 'crud.read.feedback', line: 'not haici\'s' }] } } }
  ]
  t.is(await read(execution({ done })), '2 feedback recorded here, newest first:\nrequest 3: service/stop .: stopping should say why\nrequest 1: crud/read swarms: the list is empty', 'each its request and its entry\'s line whole; one run inside a haicc/goto request found; another protocol\'s event of the same name not')
  const none = execution()
  t.is(await read(none), 'No feedback recorded here.', 'none: said')
  t.alike(none.logged, [['verbose', 'read', 'Read 0 records of the request log: 0 feedback found.']], 'what it read, logged')
})
