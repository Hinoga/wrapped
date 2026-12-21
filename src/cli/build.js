import { parseArgs } from 'node:util'
import { buildSite } from '../modules/publish/application/buildSite.js'
import { createNodeFileSystem } from '../modules/publish/infrastructure/createNodeFileSystem.js'
import { createSharpImages } from '../modules/publish/infrastructure/createSharpImages.js'
import { createEsbuildBundler } from '../modules/publish/infrastructure/createEsbuildBundler.js'

const { values } = parseArgs({
  options: {
    chat: { type: 'string', default: 'data/chat.txt' },
    config: { type: 'string', default: 'data/config.json' },
    photos: { type: 'string', default: 'data/photos' },
    passphrase: { type: 'string', default: 'data/passphrase.txt' },
    out: { type: 'string', default: 'out' },
    url: { type: 'string', default: '' },
  },
})

const paths = {
  chat: values.chat,
  config: values.config,
  photos: values.photos,
  passphrase: values.passphrase,
  out: values.out,
  template: 'web/template.html',
  css: 'web/styles.css',
  entry: 'web/src/main.js',
}

const result = await buildSite({
  fileSystem: createNodeFileSystem(),
  images: createSharpImages(),
  bundler: createEsbuildBundler(),
  paths,
})

console.log(`Built ${values.out}/index.html (${Math.round(result.bytes / 1024)} KB) from ${result.messages} messages`)
console.log(`Passphrase: ${result.passphrase}`)
if (values.url) console.log(`Link: ${values.url}#${result.passphrase}`)
