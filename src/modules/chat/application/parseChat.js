import { stripMarks } from './stripMarks.js'
import { parseHeader } from './parseHeader.js'
import { classifyBody } from './classifyBody.js'

function splitSpeaker(rest) {
  const separator = rest.indexOf(': ')
  if (separator === -1) return { speaker: null, body: rest }
  return { speaker: rest.slice(0, separator).trim(), body: rest.slice(separator + 2) }
}

function speakerIndex(speakers, name) {
  const known = speakers.indexOf(name)
  if (known !== -1) return known
  speakers.push(name)
  return speakers.length - 1
}

export function parseChat(raw) {
  const speakers = []
  const entries = []
  const report = { lines: 0, unparsed: 0, system: 0, emptyBody: 0 }
  for (const rawLine of raw.split(/\r?\n/)) {
    report.lines += 1
    const line = stripMarks(rawLine)
    const header = parseHeader(line)
    if (header) {
      const { speaker, body } = splitSpeaker(header.rest)
      entries.push({ header, speaker, body })
      continue
    }
    const current = entries.at(-1)
    if (!line.trim()) continue
    if (current) current.body += `\n${line}`
    else report.unparsed += 1
  }
  const messages = []
  for (const { header, speaker, body } of entries) {
    if (speaker === null) {
      report.system += 1
      continue
    }
    const { kind, text, mediaType } = classifyBody(body)
    if (kind === 'system') {
      report.system += 1
      continue
    }
    if (kind === 'empty') {
      report.emptyBody += 1
      continue
    }
    messages.push({
      date: header.date,
      hour: header.hour,
      minute: header.minute,
      second: header.second,
      speaker: speakerIndex(speakers, speaker),
      kind,
      mediaType,
      text,
    })
  }
  return { messages, speakers, report }
}
