export function createHaptics() {
  const label = document.createElement('label')
  label.setAttribute('aria-hidden', 'true')
  label.style.cssText = 'position:fixed;left:-100px;top:-100px;opacity:0;pointer-events:none'
  const input = document.createElement('input')
  input.type = 'checkbox'
  input.setAttribute('switch', '')
  label.append(input)
  document.body.append(label)
  return {
    pulse(pattern = 10) {
      if (navigator.vibrate) navigator.vibrate(pattern)
      else label.click()
    },
  }
}
