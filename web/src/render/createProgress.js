import { h } from './h.js'

export function createProgress(slides) {
  const chapters = [...new Set(slides.map((slide) => slide.chapter))]
  const element = h('div', 'progress')
  element.setAttribute('aria-hidden', 'true')
  const fills = chapters.map(() => {
    const segment = h('span', 'segment')
    const fill = h('i')
    segment.append(fill)
    element.append(segment)
    return fill
  })
  return {
    element,
    update(index) {
      const current = slides[index].chapter
      chapters.forEach((chapter, position) => {
        const inChapter = slides.filter((slide) => slide.chapter === chapter)
        const done = slides.slice(0, index + 1).filter((slide) => slide.chapter === chapter).length
        const share = chapter < current ? 1 : chapter === current ? done / inChapter.length : 0
        fills[position].style.transform = `scaleX(${share})`
      })
    },
  }
}
