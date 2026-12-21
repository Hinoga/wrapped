import { selectYear } from './selectYear.js'
import { buildDaily } from './buildDaily.js'
import { computePerMonth } from './computePerMonth.js'
import { computePerWeekday } from './computePerWeekday.js'
import { computePerHour } from './computePerHour.js'
import { computeBusiestDays } from './computeBusiestDays.js'
import { computeQuietDays } from './computeQuietDays.js'
import { computeLongestStreak } from './computeLongestStreak.js'
import { computePauses } from './computePauses.js'
import { computeStyle } from './computeStyle.js'
import { computeMedia } from './computeMedia.js'
import { extractWords } from './extractWords.js'
import { extractEmojis } from './extractEmojis.js'
import { countPhrases } from './countPhrases.js'
import { countTerms } from './countTerms.js'
import { dayNumber } from './dayNumber.js'

export const SCHEMA_VERSION = 1

export function computeStats(allMessages, { year, excludedDates = new Set(), hiddenWords = new Set(), keptWords = new Set(), terms = [], isTextUsable = () => true }) {
  const messages = selectYear(allMessages, year)
  if (!messages.length) throw new Error(`No messages found for ${year}`)
  const daily = buildDaily(messages, year)
  const textMessages = messages.filter((message) => message.kind === 'text')
  const usableTexts = textMessages
    .filter((message) => !excludedDates.has(message.date) && isTextUsable(message))
    .map((message) => message.text)
  return {
    schema_version: SCHEMA_VERSION,
    year,
    data_through: daily.end,
    days_elapsed: daily.counts.length,
    first_message: { date: messages[0].date, count_that_day: daily.counts[dayNumber(messages[0].date) - dayNumber(daily.start)] },
    totals: {
      messages: messages.length,
      text_messages: textMessages.length,
      non_text_messages: messages.length - textMessages.length,
      characters: textMessages.reduce((sum, message) => sum + message.text.length, 0),
      active_days: daily.counts.filter((count) => count > 0).length,
      longest_streak: computeLongestStreak(daily),
    },
    per_month: computePerMonth(daily),
    per_weekday: computePerWeekday(daily),
    per_hour: computePerHour(messages),
    daily: { start: daily.start, counts: daily.counts },
    busiest_days: computeBusiestDays(messages, daily, excludedDates),
    quiet_days: computeQuietDays(daily, excludedDates),
    pauses: computePauses(messages),
    words: extractWords(usableTexts, { hidden: hiddenWords, keep: keptWords }),
    emojis: extractEmojis(usableTexts),
    phrases: countPhrases(usableTexts),
    terms: countTerms(usableTexts, terms),
    style: computeStyle(textMessages),
    media: computeMedia(messages),
    calls: { count: messages.filter((message) => message.kind === 'call').length },
  }
}
