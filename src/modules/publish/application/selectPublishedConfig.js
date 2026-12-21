import { publishScene } from './publishScene.js'

export function selectPublishedConfig(config, photos) {
  return {
    closing_text: config.closing_text,
    nickname: config.nickname ?? '',
    closing_lines: config.closing_lines ?? [],
    signature: config.signature ?? '',
    first_message: {
      contact: config.first_message.contact,
      messages: config.first_message.messages.map((message) => ({ from: message.from, text: message.text, time: message.time })),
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
