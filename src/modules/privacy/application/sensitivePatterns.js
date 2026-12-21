export const IDENTIFIER_PATTERNS = [
  ['url', /https?:\/\/\S+|www\.\S+/i],
  ['email', /[\w.+-]+@[\w-]+\.[\w.-]+/],
  ['handle', /(?:^|[^\w])@\w{3,}/],
  ['domain', /\b[\w-]+\.(?:com|net|org|io|co|me|app|ly|tv|gl)\b\/?\S*/i],
  ['phone', /(?:\+?\d[\s().-]?){9,}/],
  ['long-number', /\b\d{6,}\b/],
  ['iban', /\b[A-Z]{2}\d{2}[A-Z0-9 ]{10,30}\b/],
  ['coordinates', /-?\d{1,3}\.\d{4,},\s?-?\d{1,3}\.\d{4,}/],
]

export const TOPIC_PATTERNS = [
  ['credentials', /contraseñ|password|\bpin\b|c[oó]digo|\bclave\b|iban|tarjeta|cuenta bancaria/i],
  ['intimate', /sexo|sexual|desnud|follar|polla|co[ñn]o|orgasm/i],
  ['health', /m[eé]dic|enferm|diagn[oó]stic|receta|hospital|urgencias|ansiedad|depre|terapia|psic[oó]log|medicaci|pastilla|embaraz|paciente|consultorio|cirug[ií]a|patolog[ií]a/i],
  ['money', /dinero|transferencia|bizum|n[oó]mina|sueldo|hipoteca|deuda|pr[eé]stamo/i],
  ['politics-religion', /\bvoto\b|partido pol[ií]tico|religi[oó]n/i],
]
