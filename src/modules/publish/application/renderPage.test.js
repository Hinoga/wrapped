import { test } from 'node:test'
import assert from 'node:assert/strict'
import { renderPage } from './renderPage.js'

const template = '<style>/*STYLE*/</style><i>/*VAULT*/</i><script>/*SCRIPT*/</script>'

test('fills style, vault json and script', () => {
  const html = renderPage({ template, css: 'a{}', script: 'run()', schedule: { unlock_date: 'x' }, vault: { data: 'd' } })
  assert.equal(html, '<style>a{}</style><i>{"schedule":{"unlock_date":"x"},"vault":{"data":"d"}}</i><script>run()</script>')
})

test('closing tags inside css or script cannot break out', () => {
  const html = renderPage({ template, css: 'a</style><b>', script: 'x="</script>"', schedule: {}, vault: {} })
  assert.ok(!html.slice(0, -'</script>'.length).includes('</script>'))
  assert.equal(html.match(/<\/style>/g).length, 1)
})

test('dollar patterns in the script are inserted literally', () => {
  const html = renderPage({ template, css: '', script: "a = '$&'", schedule: {}, vault: {} })
  assert.ok(html.includes("a = '$&'"))
})
