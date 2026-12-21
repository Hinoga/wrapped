export function firstMessageSlide({ stats, config }) {
  return {
    id: 'first',
    chapter: 0,
    cue: 'pop',
    theme: 'wine',
    kicker: 'Todo empezó así',
    headline: 'El año empezó con nuestras voces.',
    sub: 'Antes de escribirnos, nos mandamos un audio. Así de cerca empezó este año.',
    visual: { type: 'chat', day: stats.first_message.date, messages: config.first_message.messages },
  }
}
