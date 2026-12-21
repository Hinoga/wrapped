const IOS = /^\[(\d{1,2})\/(\d{1,2})\/(\d{2,4}),?\s+(\d{1,2}):(\d{2})(?::(\d{2}))?\s?([ap])\.?\s?m\.?\]\s(.*)$|^\[(\d{1,2})\/(\d{1,2})\/(\d{2,4}),?\s+(\d{1,2}):(\d{2})(?::(\d{2}))?\]\s(.*)$/i
const ANDROID = /^(\d{1,2})\/(\d{1,2})\/(\d{2,4}),?\s+(\d{1,2}):(\d{2})(?::(\d{2}))?\s?([ap])\.?\s?m\.?\s-\s(.*)$|^(\d{1,2})\/(\d{1,2})\/(\d{2,4}),?\s+(\d{1,2}):(\d{2})(?::(\d{2}))?\s-\s(.*)$/i

function pad(value) {
  return String(value).padStart(2, '0')
}

function toHour24(hour, meridiem) {
  if (!meridiem) return hour
  const isPm = meridiem.toLowerCase() === 'p'
  if (isPm) return hour === 12 ? 12 : hour + 12
  return hour === 12 ? 0 : hour
}

function fromGroups(groups, line) {
  const [day, month, rawYear, hour, minute, second, meridiem, rest] = groups
  if (Number(month) > 12 || Number(month) < 1 || Number(day) > 31 || Number(day) < 1) {
    throw new Error(`Unsupported date order (expected day/month/year): ${line.slice(0, 30)}`)
  }
  const year = rawYear.length === 2 ? 2000 + Number(rawYear) : Number(rawYear)
  return {
    date: `${year}-${pad(month)}-${pad(day)}`,
    hour: toHour24(Number(hour), meridiem),
    minute: Number(minute),
    second: Number(second ?? 0),
    rest,
  }
}

export function parseHeader(line) {
  const match = IOS.exec(line) ?? ANDROID.exec(line)
  if (!match) return null
  const withMeridiem = match[1] !== undefined
  const groups = withMeridiem
    ? match.slice(1, 9)
    : [...match.slice(9, 15), undefined, match[15]]
  return fromGroups(groups, line)
}
