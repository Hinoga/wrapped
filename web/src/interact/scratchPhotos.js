import { h } from '../render/h.js'
import { scratchedShare } from './scratchedShare.js'

const REVEAL_SHARE = 0.5
const BRUSH = 34

export function scratchPhotos(node, { sound, haptics }) {
  const frames = [...node.querySelectorAll('.polaroid')]
  let remaining = frames.length
  const done = () => {
    remaining -= 1
    if (remaining === 0) node.querySelector('.hint')?.remove()
  }
  frames.forEach((frame) => {
    const image = frame.querySelector('img')
    const wrapper = h('div', 'scratch-wrap')
    image.replaceWith(wrapper)
    const canvas = h('canvas', 'scratch')
    wrapper.append(image, canvas)
    requestAnimationFrame(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = wrapper.offsetWidth * ratio
      canvas.height = wrapper.offsetHeight * ratio
      const context = canvas.getContext('2d')
      const paint = context.createLinearGradient(0, 0, canvas.width, canvas.height)
      paint.addColorStop(0, '#7a1f4f')
      paint.addColorStop(1, '#ff6b5b')
      context.fillStyle = paint
      context.fillRect(0, 0, canvas.width, canvas.height)
      context.font = `${28 * ratio}px serif`
      context.textAlign = 'center'
      context.textBaseline = 'middle'
      context.fillText('✨', canvas.width / 2, canvas.height / 2)
      context.globalCompositeOperation = 'destination-out'
      context.lineWidth = BRUSH * ratio
      context.lineCap = 'round'
      let last = null
      let revealed = false
      const point = (event) => {
        const box = canvas.getBoundingClientRect()
        return [((event.clientX - box.left) / box.width) * canvas.width, ((event.clientY - box.top) / box.height) * canvas.height]
      }
      canvas.addEventListener('pointerdown', (event) => {
        event.stopPropagation()
        canvas.setPointerCapture(event.pointerId)
        sound.unlock()
        last = point(event)
        context.beginPath()
        context.arc(last[0], last[1], (BRUSH * ratio) / 2, 0, Math.PI * 2)
        context.fill()
      })
      canvas.addEventListener('pointermove', (event) => {
        if (!last || revealed) return
        const next = point(event)
        context.beginPath()
        context.moveTo(last[0], last[1])
        context.lineTo(next[0], next[1])
        context.stroke()
        last = next
      })
      const end = () => {
        if (!last || revealed) return
        last = null
        if (scratchedShare(context.getImageData(0, 0, canvas.width, canvas.height).data, 24) < REVEAL_SHARE) return
        revealed = true
        sound.play('photo')
        haptics.pulse([10, 40, 10])
        canvas.classList.add('gone')
        setTimeout(() => canvas.remove(), 600)
        done()
      }
      canvas.addEventListener('pointerup', end)
      canvas.addEventListener('pointercancel', end)
      canvas.addEventListener('click', (event) => event.stopPropagation())
    })
  })
}
