import { countWord } from './count.js'

const input = document.getElementById('word')
const output = document.getElementById('count')

// The active tab's visible text, read once when the popup opens. Counting then
// happens locally on every keystroke, so there's no re-scan per character.
let pageText = ''

async function init() {
  if (!input || !output) {
    return
  }

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
  if (!tab?.id) {
    disable('No active tab.')
    return
  }

  try {
    const [injection] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => document.body?.innerText ?? '',
    })
    pageText = injection?.result ?? ''
  } catch {
    // Browsers block injection on internal pages (chrome://, about:, the
    // add-on stores, etc.), which surfaces here as a rejected promise.
    disable("Can't read this page.")
    return
  }

  input.addEventListener('input', render)
  render()
  input.focus()
  input.select()
}

function render() {
  const word = input.value.trim()
  if (!word) {
    output.classList.remove('msg')
    output.textContent = 'Type a word to count.'
    return
  }
  showCount(word, countWord(pageText, word))
}

function showCount(word, count) {
  output.classList.remove('msg')
  output.textContent = ''

  const num = document.createElement('span')
  num.className = 'num'
  num.textContent = String(count)

  output.append(`"${word}" appears `, num, count === 1 ? ' time.' : ' times.')
}

function disable(message) {
  input.disabled = true
  output.classList.add('msg')
  output.textContent = message
}

init()
