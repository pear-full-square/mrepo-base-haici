// read: haici/read at any URI: the feedback recorded in this mrepo, from
// its request log, newest first (README.md beside it).

// The event a feedback entry is stored under: the protocol and the action
// prefixed by the execution's log (haici/feedback's `feedback`).
export const EVENT = 'haici.feedback.feedback'

// log: none (exec.xpath keeps its XPathRequest in the XPath log; what it
// found is the answer)
export async function read (exec) {
  const found = []
  // request/done through exec.xpath, newest first: every record read, each
  // its feedback entries (its own, or of feedback run inside it)
  for (const ref of await (await exec.xpath('request/done/*')).all()) {
    let rec
    // catch: a record that does not read holds no feedback to say
    try { rec = await ref.content() } catch { continue }
    const log = rec?.value?.processing?.log
    if (!Array.isArray(log)) continue
    for (const e of log) if (e?.event === EVENT && typeof e.line === 'string') found.push(`request ${Number(rec.offset)}: ${e.line}`)
  }
  if (!found.length) return 'No feedback recorded here.'
  return [`${found.length} feedback recorded here, newest first:`, ...found].join('\n')
}
