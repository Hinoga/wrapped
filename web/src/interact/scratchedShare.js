export function scratchedShare(pixels, step) {
  let cleared = 0
  let total = 0
  for (let index = 3; index < pixels.length; index += 4 * step) {
    total += 1
    if (pixels[index] === 0) cleared += 1
  }
  return total === 0 ? 0 : cleared / total
}
