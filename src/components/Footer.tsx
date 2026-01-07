export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-amber-900 via-amber-800 to-amber-900 text-white py-8 px-6 mt-12">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-4">
          <h3 className="text-amber-300 font-bold text-lg mb-2">10 Days of Prayer</h3>
          <p className="text-white/90 text-sm">January 7-17, 2026</p>
        </div>
        
        <div className="border-t border-white/20 pt-4 mt-4">
          <p className="text-white/70 text-xs mb-2">
            Content published by the General Conference Ministerial Association
          </p>
          <p className="text-white/70 text-xs mb-2">
            Daily Readings by Pr. Don MacLafferty
          </p>
          <p className="text-white/60 text-xs mt-4">
            © {new Date().getFullYear()} Seventh-day Adventist Church. All rights reserved.
          </p>
          
          <div className="mt-4">
            <a 
              href="https://tendaysofprayer.org" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-amber-300 hover:text-amber-200 text-sm font-semibold transition-colors"
            >
              www.tendaysofprayer.org
            </a>
          </div>
          
          <p className="text-amber-300 text-xs mt-3 font-semibold">
            App adapted for Beacon of Hope SDA Church Zimbabwe
          </p>
          <a 
            href="https://beaconofhopesdazw.org" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-amber-300 hover:text-amber-200 text-sm transition-colors underline mt-1 inline-block"
          >
            www.beaconofhopesdazw.org
          </a>
        </div>
      </div>
    </footer>
  )
}
