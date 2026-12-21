import sharp from 'sharp'

const MAX_WIDTH = 720
const QUALITY = 72

export function createSharpImages() {
  return {
    async toDataUri(path) {
      const buffer = await sharp(path).rotate().resize({ width: MAX_WIDTH, withoutEnlargement: true }).jpeg({ quality: QUALITY, mozjpeg: true }).toBuffer()
      return `data:image/jpeg;base64,${buffer.toString('base64')}`
    },
  }
}
