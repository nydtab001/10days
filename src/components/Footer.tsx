export function Footer({ track }: { track?: 'adult' | 'kids' | null }) {
  return (
    <footer className="bg-ink text-white py-10 px-4 sm:px-6 mt-8 pb-[max(2.5rem,env(safe-area-inset-bottom))]">
      <div className="max-w-3xl mx-auto text-center">
        <img src="/brand/logo-campaign.svg" alt="10 Days of Prayer, January 6-16, 2027" className="mx-auto mb-4 h-9 sm:h-10 w-auto max-w-full" />
        <p className="text-gold italic mb-1">All Things New: Hope Starts Here</p>
        <p className="text-white/80 text-sm mb-6">January 6-16, 2027</p>

        <div className="border-t border-white/15 pt-5">
          <p className="text-white/70 text-xs mb-2">
            Content published by the General Conference Ministerial Association
          </p>
          <p className="text-white/70 text-xs mb-2">
            Daily Readings by Dr. Clinton Wahlen
          </p>
          {(track === 'kids' || !track) && (
            <p className="text-white/70 text-xs mb-2">
              Children’s resource God Keeps His Promises by Pr. Francesco Marquina and Angie Valdez, Adventist Children’s Ministries
            </p>
          )}
          <p className="text-white/55 text-xs mt-4">
            © {new Date().getFullYear()} Seventh-day Adventist Church. All rights reserved.
          </p>

          <div className="mt-4">
            <a
              href="https://tendaysofprayer.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:text-gold-soft text-sm font-semibold"
            >
              www.tendaysofprayer.org
            </a>
          </div>

          <p className="text-gold text-xs mt-4 font-semibold">
            App adapted for Beacon of Hope SDA Church Zimbabwe
          </p>
          <a
            href="https://beaconofhopesdazw.org"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold hover:text-gold-soft text-sm underline mt-1 inline-block"
          >
            www.beaconofhopesdazw.org
          </a>
        </div>
      </div>
    </footer>
  )
}
