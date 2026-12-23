import { h } from '../../render/h.js'

export function renderPhrasesGame({ rounds, intro }, { sound, haptics }) {
  const wrap = h('div', 'game phrases')
  const status = h('p', 'game-status', intro)
  const stage = h('div', 'phrase-stage')
  wrap.append(status, stage)
  let index = 0
  let firstTry = 0
  let missed = false
  const finish = () => {
    stage.replaceChildren(h('p', 'phrase-final', `${firstTry} de ${rounds.length} a la primera.`))
    sound.play('bell')
    haptics.pulse([20, 60, 20])
  }
  const show = () => {
    const round = rounds[index]
    missed = false
    const line = h('p', 'phrase-line')
    const blank = h('span', 'phrase-blank', '____')
    line.append(`${round.before} `, blank, ` ${round.after}`)
    const options = h('div', 'phrase-options')
    round.options.forEach((option) => {
      const button = h('button', 'phrase-option', option)
      button.type = 'button'
      button.addEventListener('click', (event) => {
        event.stopPropagation()
        sound.unlock()
        if (option !== round.answer) {
          missed = true
          button.disabled = true
          button.classList.add('wrong')
          sound.play('wink')
          haptics.pulse(10)
          return
        }
        if (!missed) firstTry += 1
        blank.textContent = option
        blank.classList.add('right')
        button.classList.add('right')
        options.querySelectorAll('button').forEach((node) => { node.disabled = true })
        sound.play('chips')
        haptics.pulse([10, 30, 10])
        status.textContent = `${index + 1} de ${rounds.length}`
        setTimeout(() => {
          index += 1
          if (index < rounds.length) show()
          else finish()
        }, 900)
      })
      options.append(button)
    })
    stage.replaceChildren(line, options)
  }
  show()
  return wrap
}
