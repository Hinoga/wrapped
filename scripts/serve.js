import { createServer } from 'node:https'
import { readFileSync } from 'node:fs'
import { networkInterfaces } from 'node:os'

const [directory = 'out-local', port = '8767'] = process.argv.slice(2)
const credentials = { key: readFileSync('data/dev-key.pem'), cert: readFileSync('data/dev-cert.pem') }

createServer(credentials, (request, response) => {
  response.setHeader('content-type', 'text/html; charset=utf-8')
  response.setHeader('cache-control', 'no-store')
  response.end(readFileSync(`${directory}/index.html`))
}).listen(Number(port), '0.0.0.0')

const lan = Object.values(networkInterfaces()).flat().find((entry) => entry.family === 'IPv4' && !entry.internal)
console.log(`https://localhost:${port}/`)
if (lan) console.log(`https://${lan.address}:${port}/`)
