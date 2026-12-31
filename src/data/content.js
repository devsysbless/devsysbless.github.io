import * as en from './content.en.js'
import * as id from './content.id.js'

// ============================================================
// Data usaha yang sama di semua bahasa.
// Teks website ada di content.en.js (Inggris) dan content.id.js (Indonesia).
// ============================================================
export const SITE = {
  name: 'Dev Sys Bless',
  // TODO: ganti dengan alamat Gmail usaha Anda yang sebenarnya
  email: 'devsysbless@gmail.com',
  github: 'https://github.com/devsysbless',
  repo: 'https://github.com/devsysbless/devsysbless.github.io',
}

export const CONTENT = { en, id }

export const LANGUAGES = [
  { code: 'en', short: 'EN', name: 'English' },
  { code: 'id', short: 'ID', name: 'Bahasa Indonesia' },
]
export const DEFAULT_LANG = 'en'
