import { requestInstall, useInstall } from '../install'

export function Footer({ track }: { track: 'adult' | 'kids' }) {
  const kids = track === 'kids'
  const { installed } = useInstall()

  return (
    <footer className={`kids-footer text-white py-10 px-4 sm:px-6 mt-8 pb-[max(2.5rem,env(safe-area-inset-bottom))] ${kids ? 'bg-[#1a100c]' : 'bg-ink'}`}>
      <div className="max-w-3xl mx-auto text-center">
        {kids ? (
          <>
            <img
              src="/kids/cover.jpg"
              alt="God Keeps His Promises. Children’s resource for 10 Days of Prayer, January 6-16, 2027."
              className="mx-auto mb-4 h-28 w-auto rounded-sm"
            />
            <p className="text-[#f26923] italic mb-1">God Keeps His Promises</p>
            <p className="text-white/80 text-sm mb-6">Children’s resource · January 6-16, 2027</p>
          </>
        ) : (
          <>
            <img src="/brand/logo-campaign.svg" alt="10 Days of Prayer, January 6-16, 2027" className="mx-auto mb-4 h-9 sm:h-10 w-auto max-w-full" />
            <p className="text-gold italic mb-1">All Things New: Hope Starts Here</p>
            <p className="text-white/80 text-sm mb-6">January 6-16, 2027</p>
          </>
        )}

        {!installed && (
          <button
            type="button"
            onClick={requestInstall}
            className={`mb-6 min-h-11 rounded-full border-2 px-6 py-2 text-sm font-bold text-white ${kids ? 'border-[#f26923]' : 'border-gold'}`}
          >
            Install app
          </button>
        )}

        <div className="border-t border-white/15 pt-5">
          {kids ? (
            <p className="text-white/70 text-xs mb-2">
              Children’s resource God Keeps His Promises by Pr. Francesco Marquina and Angie Valdez, Adventist Children’s Ministries
            </p>
          ) : (
            <>
              <p className="text-white/70 text-xs mb-2">
                Content published by the General Conference Ministerial Association
              </p>
              <p className="text-white/70 text-xs mb-2">
                Daily Readings by Dr. Clinton Wahlen
              </p>
            </>
          )}
          <p className="text-white/55 text-xs mt-4">
            © {new Date().getFullYear()} Seventh-day Adventist Church. All rights reserved.
          </p>

          <div className="mt-4">
            <a
              href="https://tendaysofprayer.org"
              target="_blank"
              rel="noopener noreferrer"
              className={`text-sm font-semibold ${kids ? 'text-[#f26923] hover:text-[#ffb089]' : 'text-gold hover:text-gold-soft'}`}
            >
              www.tendaysofprayer.org
            </a>
          </div>

          <p className={`text-xs mt-4 font-semibold ${kids ? 'text-[#f26923]' : 'text-gold'}`}>
            App adapted for Beacon of Hope SDA Church Zimbabwe
          </p>
          <a
            href="https://beaconofhopesdazw.org"
            target="_blank"
            rel="noopener noreferrer"
            className={`text-sm underline mt-1 inline-block ${kids ? 'text-[#f26923] hover:text-[#ffb089]' : 'text-gold hover:text-gold-soft'}`}
          >
            www.beaconofhopesdazw.org
          </a>
        </div>
      </div>
    </footer>
  )
}
