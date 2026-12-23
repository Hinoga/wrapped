import { SCENE_START_HOURS } from '../../../../web/src/waiting/sceneStartHours.js'

const DATE = /^\d{4}-\d{2}-\d{2}$/

function gameProblems(game, label) {
  if (game.type === 'pairs') return game.pairs?.length >= 2 ? [] : [`${label}: pairs needs at least two pairs`]
  if (game.type === 'phrases') {
    if (!game.rounds?.length) return [`${label}: phrases needs rounds`]
    return game.rounds.filter((round) => !round.options?.includes(round.answer)).map((round) => `${label}: the answer "${round.answer}" is not among its options`)
  }
  if (game.type === 'catch') return game.emojis?.length >= 2 && game.seconds > 0 && game.goal > 0 && game.rule && game.win && game.lose ? [] : [`${label}: catch needs at least two emojis, seconds, a goal, a rule, a win and a lose text`]
  if (game.type === 'key') return game.lines?.length && game.holdMs > 0 ? [] : [`${label}: key needs lines and holdMs`]
  return [`${label}: unknown game type "${game.type}"`]
}

export function assertWaiting(waiting, unlockDate) {
  if (!waiting) return []
  const problems = []
  if (!DATE.test(waiting.date ?? '')) problems.push('waiting.date must be YYYY-MM-DD')
  else if (waiting.date >= unlockDate) problems.push('waiting.date must be before unlock_date')
  if (waiting.scenes?.length !== SCENE_START_HOURS.length) problems.push(`waiting needs exactly ${SCENE_START_HOURS.length} scenes`)
  for (const [index, scene] of (waiting.scenes ?? []).entries()) {
    const label = `waiting scene ${index + 1}`
    for (const field of ['icon', 'kicker', 'title', 'clue']) if (!scene[field]) problems.push(`${label}: ${field} is required`)
    if (!scene.game) problems.push(`${label}: game is required`)
    else problems.push(...gameProblems(scene.game, label))
  }
  return problems
}
