// Remove prose sentence stops while preserving dots inside URLs, decimals and names
// This applies to authored copy only, never visitor input, model output or code
export function prose(value) {
  if (typeof value !== 'string') return value
  const separator = /[\u0600-\u06ff]/u.test(value) ? '؛' : ';'
  return value.replace(/\.+(?=\s*$|[»”"\u2019)\]])/g, '').replace(/\.+(?=\s)/g, separator)
}
const cache = new WeakMap()
export function editorial(value) {
  if (typeof value === 'string') return prose(value)
  if (!value || typeof value !== 'object') return value
  if (cache.has(value)) return cache.get(value)
  const result = Array.isArray(value) ? [] : {}
  cache.set(value, result)
  for (const [key, item] of Object.entries(value)) result[key] = editorial(item)
  return result
}
