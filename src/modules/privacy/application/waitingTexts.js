function gameTexts(game) {
  if (game.type === 'pairs') return [game.intro, ...(game.pairs ?? []).map((pair) => pair.label)]
  if (game.type === 'phrases') return [game.intro, ...(game.rounds ?? []).flatMap((round) => [round.before, round.after, ...(round.options ?? [])])]
  if (game.type === 'catch') return [game.intro, game.rule, game.win, game.lose]
  if (game.type === 'key') return [game.intro, ...(game.lines ?? [])]
  return [game.intro]
}

export function waitingTexts(waiting) {
  return (waiting?.scenes ?? []).flatMap((scene) => [scene.kicker, scene.title, scene.clue, ...(scene.game ? gameTexts(scene.game) : [])])
}
