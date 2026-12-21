export function selectPublishedStats(stats, config) {
  const wordsShown = new Set(config.words_show)
  const emojisShown = new Set([...config.emojis_show, ...(config.playful?.emojis ?? [])])
  return {
    year: stats.year,
    data_through: stats.data_through,
    days_elapsed: stats.days_elapsed,
    first_message: stats.first_message,
    totals: stats.totals,
    per_month: stats.per_month,
    per_hour: stats.per_hour,
    daily: stats.daily,
    busiest_days: stats.busiest_days,
    quiet_days: stats.quiet_days,
    words: stats.words.filter((entry) => wordsShown.has(entry.word)),
    emojis: stats.emojis.filter((entry) => emojisShown.has(entry.emoji)),
    phrases: stats.phrases,
    terms: stats.terms.filter((entry) => entry.count > 0),
  }
}
