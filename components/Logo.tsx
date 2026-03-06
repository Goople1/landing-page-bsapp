export default function Logo({ size = 'default' }: { size?: 'default' | 'large' }) {
  const isLarge = size === 'large'

  return (
    <a href="/" className="flex items-center gap-3 group select-none">
      {/* ── Circular symbol: two overlapping rings + center dot ── */}
      <svg
        width={isLarge ? 58 : 46}
        height={isLarge ? 58 : 46}
        viewBox="0 0 58 58"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0 transition-opacity duration-300 group-hover:opacity-90"
      >
        <defs>
          <linearGradient id="indigoRing" x1="10%" y1="10%" x2="90%" y2="90%">
            <stop offset="0%" stopColor="#818CF8" />
            <stop offset="55%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
          <linearGradient id="indigoDot" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A5B4FC" />
            <stop offset="100%" stopColor="#6366F1" />
          </linearGradient>
        </defs>

        {/* Left circle */}
        <circle cx="22" cy="29" r="16.5" stroke="url(#indigoRing)" strokeWidth="1.7" fill="none" />
        {/* Right circle */}
        <circle cx="36" cy="29" r="16.5" stroke="url(#indigoRing)" strokeWidth="1.7" fill="none" />
        {/* Filled dot at intersection center */}
        <circle cx="29" cy="29" r="6" fill="url(#indigoDot)" />
        {/* Inner ring on dot */}
        <circle cx="29" cy="29" r="3.5" fill="none" stroke="#4338CA" strokeWidth="0.9" strokeOpacity="0.45" />
      </svg>

      {/* ── Wordmark ── */}
      <div className="leading-none">
        <div className={`logo-wordmark font-black ${isLarge ? 'text-3xl' : 'text-[22px]'}`}>
          BSAPP
        </div>
        <div
          className={`tracking-[0.24em] uppercase font-semibold mt-0.5 ${isLarge ? 'text-[11px]' : 'text-[8.5px]'}`}
          style={{ color: 'rgba(129,140,248,0.50)' }}
        >
          Company
        </div>
      </div>
    </a>
  )
}
