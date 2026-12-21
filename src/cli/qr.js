import { parseArgs } from 'node:util'
import { readFileSync } from 'node:fs'
import QRCode from 'qrcode'

const { values } = parseArgs({
  options: {
    url: { type: 'string' },
    passphrase: { type: 'string', default: 'data/passphrase.txt' },
    out: { type: 'string', default: 'data/qr.png' },
  },
})

if (!values.url) throw new Error('Pass --url, the address where the page is published')

const passphrase = readFileSync(values.passphrase, 'utf8').trim()
await QRCode.toFile(values.out, `${values.url}#${passphrase}`, { width: 900, margin: 2, errorCorrectionLevel: 'M' })
console.log(`Wrote ${values.out}`)
