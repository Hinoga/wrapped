import { parseChat } from '../../chat/application/parseChat.js'
import { computeStats } from '../../stats/application/computeStats.js'
import { createTextFilter } from '../../privacy/application/createTextFilter.js'
import { assertConfig } from '../../privacy/application/assertConfig.js'
import { foldAccents } from '../../stats/application/foldAccents.js'

const MAX_UNPARSED_SHARE = 0.02
const DATE = /^\d{4}-\d{2}-\d{2}$/

function hiddenWordsOf(exclude, speakers) {
  const keywords = exclude.filter((entry) => !DATE.test(entry))
  const names = speakers.flatMap((name) => name.match(/\p{L}+/gu) ?? [])
  return new Set([...keywords, ...names].map((word) => foldAccents(word.toLowerCase())))
}

export function prepareStats(fileSystem, paths) {
  const config = JSON.parse(fileSystem.readText(paths.config))
  const exclude = config.exclude ?? []
  const parsed = parseChat(fileSystem.readText(paths.chat))
  if (parsed.report.unparsed / parsed.report.lines > MAX_UNPARSED_SHARE) throw new Error(`Too many unparsed lines: ${parsed.report.unparsed}`)
  const stats = computeStats(parsed.messages, {
    year: config.year,
    excludedDates: new Set(exclude.filter((entry) => DATE.test(entry))),
    hiddenWords: hiddenWordsOf(exclude, parsed.speakers),
    keptWords: new Set(config.words_show),
    terms: config.terms_show ?? [],
    isTextUsable: createTextFilter(exclude),
  })
  assertConfig(config, stats)
  return { config, stats, report: parsed.report }
}
