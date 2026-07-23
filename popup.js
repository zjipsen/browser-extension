import { countWord } from './count.js'

const WORD = 'cat'
const output = document.getElementById('count')

async function run() {
  if (!output) {
    return
  }

  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true })
  if (!tab?.id) {
    showMessage('No active tab.')
    return
  }

  try {
    const [injection] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => document.body?.innerText ?? '',
    })
    showCount(countWord(injection?.result ?? '', WORD))
  } catch {
    // Browsers block script injection on internal pages (chrome://, about:,
    // the add-on stores, etc.), which surfaces here as a rejected promise.
    showMessage("Can't read this page.")
  }
}

function showCount(count) {
  if (!output) {
    return
  }
  output.classList.remove('msg')
  output.textContent = ''

  const num = document.createElement('span')
  num.className = 'num'
  num.textContent = String(count)

  output.append(
    `The word "${WORD}" appears `,
    num,
    count === 1 ? ' time.' : ' times.',
  )
}

function showMessage(message) {
  if (!output) {
    return
  }
  output.classList.add('msg')
  output.textContent = message
}

run()
