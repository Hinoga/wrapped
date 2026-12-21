import { prepareStats } from './prepareStats.js'
import { findTopics } from '../../privacy/application/findTopics.js'
import { sceneTexts } from '../../privacy/application/sceneTexts.js'
import { selectPublishedStats } from './selectPublishedStats.js'
import { formatReview } from './formatReview.js'

export function buildReview(fileSystem, paths) {
  const { config, stats, report } = prepareStats(fileSystem, paths)
  const published = selectPublishedStats(stats, config)
  const topicWarnings = [
    ...config.scenes.flatMap(sceneTexts),
    ...(config.playful?.lines ?? []).map((line) => line.text),
  ].map((text) => ({ text, topics: findTopics(text) })).filter((entry) => entry.topics.length)
  return formatReview({ config, published, report, topicWarnings })
}
