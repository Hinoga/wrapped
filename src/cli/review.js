import { parseArgs } from 'node:util'
import { buildReview } from '../modules/publish/application/buildReview.js'
import { createNodeFileSystem } from '../modules/publish/infrastructure/createNodeFileSystem.js'

const { values } = parseArgs({
  options: {
    chat: { type: 'string', default: 'data/chat.txt' },
    config: { type: 'string', default: 'data/config.json' },
  },
})

console.log(buildReview(createNodeFileSystem(), { chat: values.chat, config: values.config }))
