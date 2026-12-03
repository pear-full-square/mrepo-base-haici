// read: haici/read at any URI: the feedback recorded in this mrepo, from
// its request log, newest first (README.md beside it).

// The event a feedback entry is stored under: the protocol and the action
// prefixed by the execution's log (haici/feedback's `feedback`).
export const EVENT = 'haici.feedback.feedback'

// log: read, at verbose: how many records were read, how many entries found
// (exec.xpath keeps its XPathRequest in the XPath log)
export async function read (exec) {
  const found = []
  let records = 0
  // request/done through exec.xpath: every record read, each its feedback
  // entries (its own, or of feedback run inside it); sorted after, newest
  // first, a record's entries in the order logged
  for (const ref of await (await exec.xpath('request/done/*')).all()) {
    let rec
    // catch: a record that does not read holds no feedback to say
    try { rec = await ref.content() } catch { continue }
    records++
    const log = rec?.value?.processing?.log
    if (!Array.isArray(log)) continue
    for (const e of log) if (e?.event === EVENT && typeof e.line === 'string') found.push({ offset: Number(rec.offset), line: `request ${Number(rec.offset)}: ${e.line}` })
  }
  exec.log('verbose', 'read', `Read ${records} ${records === 1 ? 'record' : 'records'} of the request log: ${found.length} feedback found.`)
  if (!found.length) return 'No feedback recorded here.'
  return [`${found.length} feedback recorded here, newest first:`, ...found.sort((a, b) => b.offset - a.offset).map(f => f.line)].join('\n')
}
