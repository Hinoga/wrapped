import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildSite } from './buildSite.js'
import { decryptPayload } from '../../vault/application/decryptPayload.js'
import { createInMemoryFileSystem } from '../infrastructure/createInMemoryFileSystem.js'
import { createInMemoryImages } from '../infrastructure/createInMemoryImages.js'
import { createInMemoryBundler } from '../infrastructure/createInMemoryBundler.js'

const paths = {
  chat: 'in/chat.txt',
  config: 'in/config.json',
  photos: 'in/photos',
  passphrase: 'in/passphrase.txt',
  out: 'out',
  template: 'in/template.html',
  css: 'in/style.css',
  entry: 'in/main.js',
}

const TEMPLATE = '<html><style>/*STYLE*/</style><script id="vault" type="application/json">/*VAULT*/</script><script>/*SCRIPT*/</script></html>'

const BASE_CHAT = [
  '[1/01/26, 08:00:00] Anastasia: buenos días cariño playa',
  '[1/01/26, 09:00:00] Leonardo: te amo mucho cariño playa',
  '[1/01/26, 10:00:00] Anastasia: tengo un secreto guardado',
  '[2/01/26, 21:00:00] Leonardo: vamos a la montaña cariño',
  '[2/01/26, 21:30:00] Anastasia: ❤ montaña hermosa',
  '[3/01/26, 12:00:00] Leonardo: pizza casera hoy',
].join('\n')

const LONGER_CHAT = `${BASE_CHAT}\n[4/01/26, 10:00:00] Anastasia: hola cariño\n[5/01/26, 10:00:00] Leonardo: hola montaña`

function config(overrides = {}) {
  return {
    year: 2026,
    unlock_date: '2026-12-25',
    expire_date: '2026-12-31',
    exclude: ['secreto'],
    names: { yo: 'Leo', tu: 'Ana' },
    month_notes: { '2026-01': 'nota de mes unica' },
    first_message: { messages: [{ from: 'yo', text: 'frase inicial unica', time: '9:00' }] },
    scenes: [
      { type: 'moment', date: '2026-01-02', title: 'Titulo del momento', caption: 'Leyenda del momento', photos: ['foto.jpg', 'otra.jpg'], quote: { date: '2026-01-02', text: 'cita del momento unica', from: 'tu' } },
      { type: 'quote', date: '2026-01-02', text: 'frase de amor unica', from: 'yo' },
      { type: 'moment', date: '2026-01-03', title: 'Otro titulo', caption: 'Otra leyenda', photos: ['foto.jpg'] },
      { type: 'pick', headline: 'Elige una', sub: 'al azar', cards: [{ date: '2026-01-01', text: 'carta unica', from: 'yo' }] },
      { type: 'mosaic', headline: 'Todo el año', sub: 'en fotos' },
    ],
    words_show: ['cariño', 'montaña'],
    emojis_show: ['❤'],
    day_notes: { '2026-01-02': 'nota del dia' },
    closing_text: 'texto de cierre unico',
    ...overrides,
  }
}

function setup(chat = BASE_CHAT, overrides = {}, extra = {}) {
  const fileSystem = createInMemoryFileSystem({
    [paths.chat]: chat,
    [paths.config]: JSON.stringify(config(overrides)),
    [paths.template]: TEMPLATE,
    [paths.css]: 'body{}',
    ...extra,
  })
  return { fileSystem, images: createInMemoryImages(), bundler: createInMemoryBundler(), paths, iterations: 1000 }
}

function vaultOf(html) {
  const match = /<script id="vault" type="application\/json">(.*?)<\/script>/s.exec(html)
  return JSON.parse(match[1])
}

test('the html contains none of the private plaintext', async () => {
  const ports = setup()
  await buildSite(ports)
  const html = ports.fileSystem.readText('out/index.html')
  const photoUri = await ports.images.toDataUri('in/photos/foto.jpg')
  const otherUri = await ports.images.toDataUri('in/photos/otra.jpg')
  for (const secret of ['Anastasia', 'Leonardo', 'Titulo del momento', 'Leyenda del momento', 'cita del momento unica', 'carta unica', 'Elige una', 'Todo el año', 'frase de amor unica', 'frase inicial unica', 'texto de cierre unico', 'nota del dia', 'cariño', 'montaña', 'te amo mucho', 'foto.jpg', 'otra.jpg', photoUri, otherUri]) {
    assert.ok(!html.includes(secret), secret)
  }
})

test('the html carries the schedule, template pieces and bundled script', async () => {
  const ports = setup()
  await buildSite(ports)
  const html = ports.fileSystem.readText('out/index.html')
  const { schedule } = vaultOf(html)
  assert.deepEqual(schedule, { unlock_date: '2026-12-25', expire_date: '2026-12-31' })
  assert.ok(html.includes('body{}'))
  assert.ok(html.includes('window.bundled=true'))
})

test('decrypting the vault with the generated passphrase yields the payload', async () => {
  const ports = setup()
  const result = await buildSite(ports)
  const { vault } = vaultOf(ports.fileSystem.readText('out/index.html'))
  const payload = await decryptPayload(vault, result.passphrase)
  assert.deepEqual(Object.keys(payload).sort(), ['config', 'stats'])
  assert.equal(payload.stats.year, 2026)
  assert.equal(payload.stats.totals.messages, 6)
  assert.equal(payload.stats.data_through, '2026-01-03')
  assert.equal(payload.config.closing_text, 'texto de cierre unico')
  assert.equal(payload.config.first_message.messages[0].text, 'frase inicial unica')
  assert.deepEqual(payload.config.names, { yo: 'Leo', tu: 'Ana' })
  assert.deepEqual(payload.config.month_notes, { '2026-01': 'nota de mes unica' })
  assert.equal(payload.config.scenes[0].title, 'Titulo del momento')
  assert.deepEqual(payload.config.scenes.map((scene) => scene.type), ['moment', 'quote', 'moment', 'pick', 'mosaic'])
  assert.equal(payload.config.scenes[1].text, 'frase de amor unica')
  assert.deepEqual(payload.config.scenes[0].photos, ['foto.jpg', 'otra.jpg'])
  assert.deepEqual(Object.keys(payload.config.photos).sort(), ['foto.jpg', 'otra.jpg'])
  for (const uri of Object.values(payload.config.photos)) assert.match(uri, /^data:image\/jpeg;base64,/)
  assert.equal(payload.config.photos['foto.jpg'], await ports.images.toDataUri('in/photos/foto.jpg'))
})

test('the payload has no excluded keyword text and only words_show words', async () => {
  const ports = setup()
  const result = await buildSite(ports)
  const { vault } = vaultOf(ports.fileSystem.readText('out/index.html'))
  const payload = await decryptPayload(vault, result.passphrase)
  assert.ok(!JSON.stringify(payload).toLowerCase().includes('secreto'))
  assert.deepEqual(payload.stats.words.map((entry) => entry.word).sort(), ['cariño', 'montaña'])
  assert.deepEqual(payload.stats.emojis, [{ emoji: '❤', count: 1 }])
  assert.ok(!JSON.stringify(payload).includes('Anastasia'))
})

test('the payload stats expose no per-person keys', async () => {
  const ports = setup()
  const result = await buildSite(ports)
  const { vault } = vaultOf(ports.fileSystem.readText('out/index.html'))
  const payload = await decryptPayload(vault, result.passphrase)
  const serialised = JSON.stringify(payload.stats)
  for (const key of ['who', 'sender', 'author', 'speaker', 'speakers']) assert.ok(!serialised.includes(`"${key}"`))
})

test('creates the passphrase file when missing', async () => {
  const ports = setup()
  const result = await buildSite(ports)
  assert.match(result.passphrase, /^[a-z2-9]{4}-[a-z2-9]{4}-[a-z2-9]{4}$/)
  assert.equal(ports.fileSystem.readText(paths.passphrase), `${result.passphrase}\n`)
})

test('reuses the passphrase file when present', async () => {
  const ports = setup(BASE_CHAT, {}, { [paths.passphrase]: 'aaaa-bbbb-cccc\n' })
  const result = await buildSite(ports)
  assert.equal(result.passphrase, 'aaaa-bbbb-cccc')
  const { vault } = vaultOf(ports.fileSystem.readText('out/index.html'))
  assert.equal((await decryptPayload(vault, 'aaaa-bbbb-cccc')).stats.year, 2026)
})

test('robots.txt disallows everything', async () => {
  const ports = setup()
  await buildSite(ports)
  assert.equal(ports.fileSystem.readText('out/robots.txt'), 'User-agent: *\nDisallow: /\n')
})

test('rebuilding with a longer chat changes the stats', async () => {
  const ports = setup()
  const first = await buildSite(ports)
  ports.fileSystem.writeText(paths.chat, LONGER_CHAT)
  const second = await buildSite(ports)
  assert.equal(first.passphrase, second.passphrase)
  const { vault } = vaultOf(ports.fileSystem.readText('out/index.html'))
  const payload = await decryptPayload(vault, second.passphrase)
  assert.equal(payload.stats.totals.messages, 8)
  assert.equal(payload.stats.data_through, '2026-01-05')
  assert.equal(second.messages, 8)
})

test('a config that fails the privacy check rejects and writes nothing', async () => {
  const ports = setup(BASE_CHAT, { scenes: [{ type: 'quote', date: '2026-01-01', text: 'llamame al 600 123 456', from: 'yo' }] })
  await assert.rejects(buildSite(ports), /Config rejected/)
  assert.ok(!ports.fileSystem.exists('out/index.html'))
  assert.ok(!ports.fileSystem.exists('out/robots.txt'))
  assert.ok(!ports.fileSystem.exists(paths.passphrase))
})

test('a year mismatch rejects and writes nothing', async () => {
  const ports = setup(BASE_CHAT, { year: 2025 })
  await assert.rejects(buildSite(ports))
  assert.ok(!ports.fileSystem.exists('out/index.html'))
})
