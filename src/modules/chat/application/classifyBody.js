import { stripMarks } from './stripMarks.js'

const MEDIA_TYPES = {
  image: 'image', imagen: 'image', video: 'video', audio: 'audio', sticker: 'sticker',
  document: 'document', documento: 'document', gif: 'gif',
}
const MEDIA_MARKER = /\s*\b(image|imagen|video|audio|sticker|document|documento|gif)\s+(?:omitted|omitid[oa])\s*$/i
const CALL = /^(?:missed\s+|llamada perdida)?(?:voice|video|llamada|videollamada)\b.*call|^(?:voice|video) call|^(?:llamada|videollamada)\b/i
const DELETED = /^(?:this message was deleted|you deleted this message|se elimin[oó] este mensaje|eliminaste este mensaje)\.?$/i
const EDITED = /<(?:this message was edited|se edit[oó] este mensaje)\.?>/gi
const ANDROID_MEDIA = /^<(?:media omitted|multimedia omitido)>$/i
const ENCRYPTION = /end-to-end encrypted|cifrados de extremo a extremo/i

export function classifyBody(body) {
  const cleaned = stripMarks(body).replace(EDITED, '').trim()
  if (!cleaned) return { kind: 'empty', text: '' }
  if (ENCRYPTION.test(cleaned)) return { kind: 'system', text: '' }
  if (DELETED.test(cleaned)) return { kind: 'deleted', text: '' }
  if (CALL.test(cleaned)) return { kind: 'call', text: '' }
  if (ANDROID_MEDIA.test(cleaned)) return { kind: 'media', text: '' }
  const media = MEDIA_MARKER.exec(cleaned)
  if (media) {
    const caption = cleaned.slice(0, media.index).trim()
    const mediaType = MEDIA_TYPES[media[1].toLowerCase()]
    return caption ? { kind: 'text', text: caption, mediaType } : { kind: 'media', text: '', mediaType }
  }
  return { kind: 'text', text: cleaned }
}
