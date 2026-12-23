import { publishScene } from './publishScene.js'
import { publishWaiting } from './publishWaiting.js'
import { publishHunt } from './publishHunt.js'

export function selectPublishedConfig(config, photos) {
  return {
    closing_text: config.closing_text,
    teasers: config.teasers ?? [],
    waiting: config.waiting ? publishWaiting(config.waiting) : null,
    hunt: config.hunt ? publishHunt(config.hunt) : null,
    names: { yo: config.names.yo, tu: config.names.tu },
    month_notes: config.month_notes ?? {},
    nickname: config.nickname ?? '',
    closing_lines: config.closing_lines ?? [],
    signature: config.signature ?? '',
    first_message: {
      messages: config.first_message.messages.map((message) => ({ from: message.from, kind: message.kind ?? 'text', text: message.text ?? '', time: message.time })),
    },
    scenes: config.scenes.map(publishScene),
    photos: Object.fromEntries(photos),
    words_show: config.words_show,
    emojis_show: config.emojis_show,
    day_notes: config.day_notes ?? {},
    playful: config.playful
      ? {
          headline: config.playful.headline,
          emojis: config.playful.emojis,
          lines: config.playful.lines.map((line) => ({ date: line.date, text: line.text, from: line.from })),
        }
      : null,
  }
}
