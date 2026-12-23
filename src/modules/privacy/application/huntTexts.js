export function huntTexts(hunt) {
  if (!hunt) return []
  return [hunt.title, hunt.intro, hunt.prize_title, hunt.prize_signature, ...(hunt.items ?? []).flatMap((item) => [item.line, item.hint])]
}
