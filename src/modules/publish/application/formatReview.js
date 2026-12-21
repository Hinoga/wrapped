import { sceneTexts } from '../../privacy/application/sceneTexts.js'

function describeScene(scene) {
  const photos = scene.photos?.length ? ` [${scene.photos.join(', ')}]` : ''
  return `  ${scene.type}${photos}\n${sceneTexts(scene).map((text) => `      ${text}`).join('\n')}`
}

export function formatReview({ config, published, report, topicWarnings }) {
  const lines = [
    `Chat lines ${report.lines}, unparsed ${report.unparsed}, system ${report.system}`,
    `Messages ${published.totals.messages} through ${published.data_through}`,
    '',
    `Words shown: ${published.words.map((entry) => `${entry.word}(${entry.count})`).join(' ')}`,
    `Emojis shown: ${published.emojis.map((entry) => `${entry.emoji}(${entry.count})`).join(' ')}`,
    '',
    `First messages: ${config.first_message.messages.map((message) => `${message.from}: ${message.kind === "audio" ? "audio" : message.text}`).join(" / ")}`,
    '',
    'Scenes:',
    ...config.scenes.map(describeScene),
    '',
    'Playful lines:',
    ...(config.playful?.lines ?? []).map((line) => `  ${line.date} ${line.from}: ${line.text}`),
    '',
    `Closing: ${[config.closing_text, ...(config.closing_lines ?? []), config.signature].join(" / ")}`,
    '',
    topicWarnings.length ? 'Sensitive topics touched (read these twice):' : 'No sensitive topics touched',
    ...topicWarnings.map((entry) => `  [${entry.topics.join(', ')}] ${entry.text.slice(0, 80)}`),
  ]
  return lines.join('\n')
}
