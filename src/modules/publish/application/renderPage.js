function inline(text) {
  return text.replace(/<\/(script|style)/gi, '<\\/$1')
}

export function renderPage({ template, css, script, schedule, vault }) {
  return template
    .replace('/*STYLE*/', () => inline(css))
    .replace('/*VAULT*/', () => JSON.stringify({ schedule, vault }))
    .replace('/*SCRIPT*/', () => inline(script))
}
