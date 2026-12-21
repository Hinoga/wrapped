export function computeStyle(textMessages) {
  const lengths = Array.from({ length: 12 }, () => ({ total: 0, count: 0 }))
  let questions = 0
  for (const message of textMessages) {
    const month = Number(message.date.slice(5, 7)) - 1
    lengths[month].total += message.text.length
    lengths[month].count += 1
    if (message.text.includes('?')) questions += 1
  }
  return {
    avg_message_length_by_month: lengths.map(({ total, count }) => (count ? Math.round((total / count) * 10) / 10 : null)),
    question_share: textMessages.length ? Math.round((questions / textMessages.length) * 1000) / 1000 : 0,
  }
}
