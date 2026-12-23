export function huntTexts(hunt) {
  if (!hunt) return []
  return [hunt.title, hunt.intro, hunt.prize_title, hunt.prize_signature, hunt.found_label, ...(hunt.items ?? []).flatMap((item) => [item.line, item.hint, item.spot?.message])]
}
