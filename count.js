// Count standalone, case-insensitive occurrences of `word` in `text`.
// Whole-word means "cat" matches "Cat" and "CAT" but not "category" or "cats".
export function countWord(text, word) {
  if (!text || !word) {
    return 0
  }
  const pattern = new RegExp(`\\b${escapeRegExp(word)}\\b`, 'gi')
  return (text.match(pattern) ?? []).length
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}
