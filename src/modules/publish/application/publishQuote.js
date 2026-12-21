export function publishQuote(quote) {
  return quote ? { date: quote.date, text: quote.text, from: quote.from } : null
}
