import { encryptPayload } from '../../vault/application/encryptPayload.js'
import { selectPublishedStats } from './selectPublishedStats.js'
import { selectPublishedConfig } from './selectPublishedConfig.js'
import { renderPage } from './renderPage.js'
import { readPassphrase } from './readPassphrase.js'
import { prepareStats } from './prepareStats.js'
import { collectPhotoNames } from './collectPhotoNames.js'
import { assertHuntSpots } from './assertHuntSpots.js'

export async function buildSite({ fileSystem, images, bundler, paths, iterations }) {
  const { config, stats, report } = prepareStats(fileSystem, paths)
  const photos = new Map()
  for (const name of collectPhotoNames(config.scenes)) photos.set(name, await images.toDataUri(`${paths.photos}/${name}`))
  const payload = { stats: selectPublishedStats(stats, config), config: selectPublishedConfig(config, photos) }
  assertHuntSpots(payload)
  const passphrase = readPassphrase(fileSystem, paths.passphrase)
  const vault = await encryptPayload(payload, passphrase, iterations)
  const html = renderPage({
    template: fileSystem.readText(paths.template),
    css: fileSystem.readText(paths.css),
    script: await bundler.bundle(paths.entry),
    schedule: { unlock_date: config.unlock_date, expire_date: config.expire_date },
    vault,
  })
  fileSystem.writeText(`${paths.out}/index.html`, html)
  fileSystem.writeText(`${paths.out}/robots.txt`, 'User-agent: *\nDisallow: /\n')
  return { passphrase, bytes: Buffer.byteLength(html), messages: stats.totals.messages, parsed: report }
}
