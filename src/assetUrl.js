/** Resolve a public/ asset path against Vite's configured base. */
export function assetUrl(path) {
  const base = import.meta.env.BASE_URL || '/'
  const normalized = String(path).replace(/^\//, '')
  return `${base}${normalized}`
}
