import { test } from 'node:test'
import assert from 'node:assert/strict'
import { countWord } from './count.js'

test('counts standalone occurrences', () => {
  assert.equal(countWord('cat cat cat', 'cat'), 3)
})

test('is case-insensitive', () => {
  assert.equal(countWord('Cat CAT cAt', 'cat'), 3)
})

test('matches whole words only', () => {
  assert.equal(countWord('category cats concatenate scatter', 'cat'), 0)
})

test('counts words separated by punctuation', () => {
  assert.equal(countWord('The cat sat. A cat! (cat)', 'cat'), 3)
})

test('returns 0 when there are no matches', () => {
  assert.equal(countWord('dogs and birds', 'cat'), 0)
})

test('handles empty text', () => {
  assert.equal(countWord('', 'cat'), 0)
})

test('counts an arbitrary word, not just "cat"', () => {
  assert.equal(countWord('dog Dog DOG dogma', 'dog'), 3)
})

test('escapes regex special characters in the word', () => {
  // Without escaping, "a.b" would match "axb" too (. as a wildcard).
  assert.equal(countWord('a.b axb a.b', 'a.b'), 2)
})
