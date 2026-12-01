// Every technology is identified by its icon file, so the display name is
// derived from that rather than repeated on all ~84 entries in data/projects/.
// Screen readers read this out for the icon-only tech links on project pages.
const names: Record<string, string> = {
  advancedCropper: 'Vue Advanced Cropper',
  android: 'Android',
  beautifulSoup: 'Beautiful Soup',
  bootstrapVue: 'BootstrapVue',
  bun: 'Bun',
  chromadb: 'Chroma',
  docker: 'Docker',
  electron: 'Electron',
  emailjs: 'EmailJS',
  fastapi: 'FastAPI',
  flask: 'Flask',
  git: 'Git',
  js: 'JavaScript',
  kotlin: 'Kotlin',
  laravel: 'Laravel',
  mpv: 'mpv',
  nodejs: 'Node.js',
  nuxt: 'Nuxt',
  openCV: 'OpenCV',
  peewee: 'Peewee',
  pinia: 'Pinia',
  pnpm: 'pnpm',
  postgresql: 'PostgreSQL',
  python: 'Python',
  pytorch: 'PyTorch',
  rekaui: 'Reka UI',
  rust: 'Rust',
  sentenceTransformers: 'Sentence Transformers',
  sqlite: 'SQLite',
  tailwind: 'Tailwind CSS',
  tauri: 'Tauri',
  tiptap: 'Tiptap',
  tmdb: 'TMDB',
  ts: 'TypeScript',
  unocss: 'UnoCSS',
  videojs: 'Video.js',
  vite: 'Vite',
  vue: 'Vue',
  vuetify: 'Vuetify',
  vuex: 'Vuex',
  yarn: 'Yarn',
  youtube: 'YouTube',
}

/** '/img/technologies/fastapi.svg' -> 'FastAPI'. Falls back to the bare filename. */
export function techName(icon: string): string {
  const key = icon.split('/').pop()?.replace(/\.\w+$/, '') ?? ''
  return names[key] ?? key
}
