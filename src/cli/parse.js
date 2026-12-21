import { parseArgs } from 'node:util'
import { prepareStats } from '../modules/publish/application/prepareStats.js'
import { createNodeFileSystem } from '../modules/publish/infrastructure/createNodeFileSystem.js'

const { values } = parseArgs({
  options: {
    chat: { type: 'string', default: 'data/chat.txt' },
    config: { type: 'string', default: 'data/config.json' },
    out: { type: 'string', default: 'data/stats.json' },
  },
})

const fileSystem = createNodeFileSystem()
const { stats } = prepareStats(fileSystem, { chat: values.chat, config: values.config })
fileSystem.writeText(values.out, `${JSON.stringify(stats, null, 2)}\n`)
console.log(`Wrote ${values.out}`)
