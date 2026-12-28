import { useState, useEffect } from 'react'

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>
}

export function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [showPrompt, setShowPrompt] = useState(() => {
    const dismissed = localStorage.getItem('installPromptDismissed')
    if (!dismissed) return true
    const daysSinceDismissal = (Date.now() - parseInt(dismissed)) / (1000 * 60 * 60 * 24)
    return daysSinceDismissal >= 7
  })

  useEffect(() => {
    if (window.matchMedia('(display-mode: standalone)').matches) {
      return
    }

    const handler = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e as BeforeInstallPromptEvent)
    }

    window.addEventListener('beforeinstallprompt', handler)
    return () => window.removeEventListener('beforeinstallprompt', handler)
  }, [])

  const handleInstallClick = async () => {
    if (!deferredPrompt) return
    deferredPrompt.prompt()
    await deferredPrompt.userChoice
    setDeferredPrompt(null)
    setShowPrompt(false)
  }

  const handleDismiss = () => {
    setShowPrompt(false)
    localStorage.setItem('installPromptDismissed', Date.now().toString())
  }

  if (!showPrompt || !deferredPrompt) return null

  return (
    <div className="install-bar fixed bottom-0 left-0 right-0 z-50 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] bg-purple text-white shadow-lg">
      <div className="max-w-3xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex-1">
          <h3 className="font-semibold text-lg mb-1">Keep this guide with you</h3>
          <p className="text-sm text-white/80">
            Install the app to read and pray offline during the 10 days.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleDismiss}
            className="min-h-11 px-4 py-2 text-sm font-medium text-white/80 hover:text-white"
          >
            Not now
          </button>
          <button
            onClick={handleInstallClick}
            className="install-btn min-h-11 px-5 py-2 bg-gold text-purple-deep rounded-full font-bold"
          >
            Install
          </button>
        </div>
      </div>
    </div>
  )
}
