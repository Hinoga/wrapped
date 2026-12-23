function publishGame(game) {
  if (game.type === 'pairs') return { type: 'pairs', intro: game.intro, pairs: game.pairs.map((pair) => ({ emoji: pair.emoji, label: pair.label })) }
  if (game.type === 'phrases') {
    return { type: 'phrases', intro: game.intro, rounds: game.rounds.map((round) => ({ before: round.before, after: round.after, options: round.options, answer: round.answer })) }
  }
  if (game.type === 'catch') return { type: 'catch', intro: game.intro, rule: game.rule, win: game.win, lose: game.lose, goal: game.goal, emojis: game.emojis, seconds: game.seconds }
  if (game.type === 'key') return { type: 'key', intro: game.intro, lines: game.lines, holdMs: game.holdMs }
  throw new Error(`Unknown game type "${game.type}"`)
}

export function publishWaiting(waiting) {
  return {
    date: waiting.date,
    scenes: waiting.scenes.map((scene) => ({ icon: scene.icon, kicker: scene.kicker, title: scene.title, clue: scene.clue, game: publishGame(scene.game) })),
  }
}
