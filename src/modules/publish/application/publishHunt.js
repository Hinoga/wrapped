const SPOT_FIELDS = ['slide', 'gesture', 'at', 'selector', 'date', 'message']

export function publishHunt(hunt) {
  return {
    title: hunt.title,
    intro: hunt.intro,
    prize_title: hunt.prize_title,
    prize_signature: hunt.prize_signature,
    found_label: hunt.found_label,
    items: hunt.items.map((item) => ({
      id: item.id,
      tier: item.tier,
      emoji: item.emoji,
      line: item.line,
      hint: item.hint,
      spot: Object.fromEntries(SPOT_FIELDS.filter((field) => item.spot[field] !== undefined).map((field) => [field, item.spot[field]])),
    })),
  }
}
