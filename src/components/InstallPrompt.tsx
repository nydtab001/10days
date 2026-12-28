import { useEffect, useRef, useState } from 'react'
import { dismissInstall, installGuide, requestInstall, useInstall, wasDismissedRecently } from '../install'

const SHOW_AFTER_MS = 3000

export function InstallPrompt() {
  const { installed, canPrompt, requested } = useInstall()
  const [guide] = useState(installGuide)
  const [ready, setReady] = useState(false)
  const [hidden, setHidden] = useState(wasDismissedRecently)
  const heading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    // Let people see the guide before offering to install it.
    const timer = window.setTimeout(() => setReady(true), SHOW_AFTER_MS)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (requested) heading.current?.focus()
  }, [requested])

  const suggested = ready && !hidden && (canPrompt || guide.suggest)
  if (installed || !(requested || suggested)) return null

  const close = () => {
    setHidden(true)
    dismissInstall()
  }

  const install = async () => {
    if (canPrompt) setHidden(true)
    await requestInstall()
  }

  return (
    <section
      aria-labelledby="install-title"
      className="install-bar fixed bottom-0 left-0 right-0 z-50 max-h-[80svh] overflow-y-auto border-t border-white/15 bg-purple p-4 pb-[max(1rem,env(safe-area-inset-bottom))] text-white shadow-[0_-8px_30px_rgba(0,0,0,0.35)]"
    >
      <div className="mx-auto flex max-w-3xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-start gap-3">
          <img src="/icons/app-192.png" alt="" className="h-12 w-12 shrink-0 rounded-xl ring-1 ring-white/40" />
          <div>
            <h2 id="install-title" ref={heading} tabIndex={-1} className="mb-1 text-lg font-semibold outline-none">
              {requested ? 'How to install the app' : 'Keep this guide with you'}
            </h2>
            {requested ? (
              <ol className="list-decimal space-y-1 pl-5 text-sm leading-6 text-white/90">
                {guide.steps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            ) : (
              <p className="text-sm text-white/85">Install the app to read and pray offline during the 10 days.</p>
            )}
            {guide.separateNotes && !canPrompt && (
              <p className="mt-2 text-sm text-white/85">
                Install before you start writing. Journal notes written in the browser do not move into the app.
              </p>
            )}
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={close}
            className="min-h-11 px-4 py-2 text-sm font-medium text-white/85 hover:text-white"
          >
            {requested ? 'Close' : 'Not now'}
          </button>
          {!requested && (
            <button
              type="button"
              onClick={install}
              className="install-btn min-h-11 rounded-full bg-gold px-5 py-2 font-bold text-purple-deep"
            >
              {canPrompt ? 'Install' : 'Show me how'}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
