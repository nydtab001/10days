import { useSyncExternalStore } from 'react'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export interface InstallGuide {
  steps: string[]
  /** Offer the steps without being asked. Off where the app may already be installed. */
  suggest: boolean
  /** Safari keeps the installed app's saved data separate from the browser's. */
  separateNotes?: boolean
}

interface InstallState {
  installed: boolean
  canPrompt: boolean
  /** The person tapped "Install app" and needs the steps. */
  requested: boolean
}

const DISMISSED_KEY = 'installPromptDismissed'
const DISMISS_DAYS = 7

function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches
    || (navigator as Navigator & { standalone?: boolean }).standalone === true
}

let promptEvent: BeforeInstallPromptEvent | null = null
let state: InstallState = { installed: isStandalone(), canPrompt: false, requested: false }
const listeners = new Set<() => void>()

function update(next: Partial<InstallState>) {
  state = { ...state, ...next }
  listeners.forEach((listener) => listener())
}

// Listen from startup: the browser sends this once and does not wait for the page to render.
window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault()
  promptEvent = event as BeforeInstallPromptEvent
  update({ canPrompt: true })
})

window.addEventListener('appinstalled', () => {
  promptEvent = null
  update({ installed: true, canPrompt: false, requested: false })
})

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useInstall() {
  return useSyncExternalStore(subscribe, () => state)
}

export function wasDismissedRecently() {
  const dismissed = Number(localStorage.getItem(DISMISSED_KEY))
  return dismissed > 0 && Date.now() - dismissed < DISMISS_DAYS * 24 * 60 * 60 * 1000
}

export function dismissInstall() {
  localStorage.setItem(DISMISSED_KEY, String(Date.now()))
  update({ requested: false })
}

/** Opens the browser's own install window, or the written steps where there isn't one. */
export async function requestInstall() {
  if (!promptEvent) {
    update({ requested: true })
    return
  }
  const event = promptEvent
  promptEvent = null
  await event.prompt()
  const { outcome } = await event.userChoice
  if (outcome === 'dismissed') localStorage.setItem(DISMISSED_KEY, String(Date.now()))
  update({ canPrompt: false, requested: false })
}

export function installGuide(): InstallGuide {
  const ua = navigator.userAgent
  const android = /Android/.test(ua)
  // iPadOS reports itself as a Mac, but Macs have no touch screen.
  const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)

  if (/FBAN|FBAV|Instagram|; wv\)/.test(ua)) {
    return {
      suggest: true,
      steps: [
        'Open the menu in the corner of this screen.',
        `Choose Open in ${ios ? 'Safari' : 'Chrome'} or Open in browser.`,
        'Install the app from there.',
      ],
    }
  }
  if (ios) {
    return {
      suggest: true,
      separateNotes: true,
      steps: [
        'Tap the Share button, a square with an arrow pointing up. If you can’t see it, open the browser menu first.',
        'Choose Add to Home Screen. You may need to scroll down or tap More.',
        'Tap Add.',
      ],
    }
  }
  if (android) {
    return {
      suggest: /Firefox/.test(ua),
      steps: [
        'Open the browser menu, usually three dots or lines.',
        'Choose Install app or Add to Home screen.',
        'Tap Install or Add.',
      ],
    }
  }
  const safari = /Macintosh/.test(ua) && !/Chrome|Chromium|Edg|Firefox/.test(ua) && /Version\/(\d+)/.exec(ua)
  if (safari && Number(safari[1]) >= 17) {
    return {
      suggest: true,
      separateNotes: true,
      steps: ['Open the File menu at the top of the screen.', 'Choose Add to Dock.', 'Click Add.'],
    }
  }
  if (/Chrome|Chromium|Edg/.test(ua)) {
    return {
      suggest: false,
      steps: [
        'Look for the install icon at the right end of the address bar, or open the browser menu.',
        'Choose Install.',
        'If you can’t see it, the app may already be installed. Look for 10 Days of Prayer among your apps.',
      ],
    }
  }
  return {
    suggest: false,
    steps: ['Open this page in Chrome or Edge.', 'Choose Install app at the bottom of the page.'],
  }
}
