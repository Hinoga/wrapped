export function firstMessageSlide({ stats, config }) {
  return {
    id: 'first',
    chapter: 0,
    cue: 'pop',
    theme: 'wine',
    kicker: 'Todo empezó así',
    headline: 'El año empezó con nuestras voces.',
    sub: 'Antes de escribirnos, nos mandamos un audio. Así empezó este año: cerquita.',
    visual: { type: 'chat', day: stats.first_message.date, messages: config.first_message.messages },
  }
}
