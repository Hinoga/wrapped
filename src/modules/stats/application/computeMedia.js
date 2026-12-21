export function computeMedia(messages) {
  const media = { image: 0, video: 0, audio: 0, sticker: 0, document: 0, gif: 0 }
  for (const message of messages) if (message.mediaType) media[message.mediaType] += 1
  return media
}
