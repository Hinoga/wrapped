import { findIdentifiers } from './findIdentifiers.js'
import { matchesExclude } from './matchesExclude.js'
import { sceneTexts } from './sceneTexts.js'
import { sceneDates } from './sceneDates.js'
import { waitingTexts } from './waitingTexts.js'
import { huntTexts } from './huntTexts.js'
import { assertWaiting } from './assertWaiting.js'
import { assertHunt } from './assertHunt.js'

const DATE = /^\d{4}-\d{2}-\d{2}$/
const FORBIDDEN_STATS_KEYS = ['who', 'sender', 'author', 'speaker', 'speakers']

function publishedTexts(config) {
  return [
    ...config.scenes.flatMap(sceneTexts),
    ...(config.first_message?.messages ?? []).map((message) => message.text),
    ...(config.closing_lines ?? []),
    ...(config.teasers ?? []),
    ...waitingTexts(config.waiting),
    ...huntTexts(config.hunt),
    config.signature,
    config.nickname,
    ...(config.terms_show ?? []).map((term) => term.label),
    config.names?.yo,
    config.names?.tu,
    ...Object.values(config.month_notes ?? {}),
    ...Object.values(config.day_notes ?? {}),
    config.closing_text,
    config.playful?.headline,
    ...(config.playful?.lines ?? []).map((line) => line.text),
  ].filter(Boolean)
}

function collectKeys(value, keys = new Set()) {
  if (Array.isArray(value)) value.forEach((item) => collectKeys(item, keys))
  else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      keys.add(key)
      collectKeys(child, keys)
    }
  }
  return keys
}

export function assertConfig(config, stats) {
  const problems = []
  if (config.year !== stats.year) problems.push(`config.year ${config.year} does not match the chat year ${stats.year}`)
  if (!DATE.test(config.unlock_date) || !DATE.test(config.expire_date)) problems.push('unlock_date and expire_date must be YYYY-MM-DD')
  else if (config.unlock_date > config.expire_date) problems.push('unlock_date is after expire_date')
  if (!config.scenes.length) problems.push('scenes is empty')
  if (!config.first_message?.messages?.length) problems.push('first_message.messages is required')
  if (!config.names?.yo || !config.names?.tu) problems.push('names.yo and names.tu are required')
  if (!(config.words_show ?? []).length) problems.push('words_show needs at least one word')
  if (config.playful && (!Array.isArray(config.playful.emojis) || !Array.isArray(config.playful.lines) || !config.playful.headline)) {
    problems.push('playful needs headline, emojis and lines')
  }
  problems.push(...assertWaiting(config.waiting, config.unlock_date), ...assertHunt(config.hunt, stats))
  for (const date of Object.keys(config.day_notes ?? {})) {
    if (date < stats.daily.start || date > stats.data_through) problems.push(`day_notes ${date} is outside the data`)
  }
  for (const text of publishedTexts(config)) {
    const identifiers = findIdentifiers(text)
    if (identifiers.length) problems.push(`"${text.slice(0, 40)}…" contains ${identifiers.join(', ')}`)
    if (matchesExclude(config.exclude ?? [], { text })) problems.push(`"${text.slice(0, 40)}…" contains an excluded keyword`)
  }
  const knownWords = new Set(stats.words.map((entry) => entry.word))
  for (const word of config.words_show ?? []) if (!knownWords.has(word)) problems.push(`words_show "${word}" is not in the computed words`)
  for (const term of config.terms_show ?? []) {
    if (!term.match || !term.label) problems.push('terms_show needs match and label')
  }
  for (const entry of stats.terms ?? []) if (entry.count === 0) problems.push(`terms_show "${entry.label}" never appears in the chat`)
  const knownEmojis = new Set(stats.emojis.map((entry) => entry.emoji))
  for (const emoji of [...(config.emojis_show ?? []), ...(config.playful?.emojis ?? [])]) {
    if (!knownEmojis.has(emoji)) problems.push(`emoji ${emoji} is not in the computed emojis`)
  }
  const publishedDates = [...config.scenes.flatMap(sceneDates), ...(config.playful?.lines ?? []).map((line) => line.date)]
  for (const date of publishedDates) {
    if (!DATE.test(date)) problems.push(`"${date}" is not a YYYY-MM-DD date`)
    else if (matchesExclude(config.exclude ?? [], { date })) problems.push(`an item dated ${date} falls on an excluded date`)
  }
  const statsKeys = collectKeys(stats)
  for (const key of FORBIDDEN_STATS_KEYS) if (statsKeys.has(key)) problems.push(`stats contains the per-person key "${key}"`)
  if (problems.length) throw new Error(`Config rejected:\n- ${problems.join('\n- ')}`)
}
