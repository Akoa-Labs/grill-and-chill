"use client";

export default function MapEmbed() {
  return (
    <div className="relative w-full h-full min-h-[280px] rounded-2xl overflow-hidden bg-[#e8e0d4]">
      {/* Stylised static map */}
      <svg
        viewBox="0 0 600 340"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Map showing Grill & Chill at 42 Ember Street, Brooklyn"
      >
        {/* Background */}
        <rect width="600" height="340" fill="#ede8e0" />

        {/* Park / green areas */}
        <rect x="0" y="60" width="120" height="90" rx="4" fill="#d4e8c8" />
        <rect x="460" y="200" width="140" height="100" rx="4" fill="#d4e8c8" />
        <rect x="300" y="280" width="80" height="60" rx="4" fill="#d4e8c8" />

        {/* Major roads */}
        <rect x="0" y="140" width="600" height="18" fill="#ffffff" />
        <rect x="0" y="143" width="600" height="12" fill="#f5f0e8" stroke="#ddd6cc" strokeWidth="1" />
        <rect x="180" y="0" width="18" height="340" fill="#ffffff" />
        <rect x="183" y="0" width="12" height="340" fill="#f5f0e8" stroke="#ddd6cc" strokeWidth="1" />
        <rect x="380" y="0" width="14" height="340" fill="#ffffff" />
        <rect x="383" y="0" width="8" height="340" fill="#f5f0e8" stroke="#ddd6cc" strokeWidth="1" />

        {/* Side streets */}
        <rect x="0" y="60" width="600" height="8" fill="#f0ece4" stroke="#e0d8cc" strokeWidth="0.5" />
        <rect x="0" y="210" width="600" height="8" fill="#f0ece4" stroke="#e0d8cc" strokeWidth="0.5" />
        <rect x="0" y="280" width="600" height="8" fill="#f0ece4" stroke="#e0d8cc" strokeWidth="0.5" />
        <rect x="80" y="0" width="8" height="340" fill="#f0ece4" stroke="#e0d8cc" strokeWidth="0.5" />
        <rect x="300" y="0" width="8" height="340" fill="#f0ece4" stroke="#e0d8cc" strokeWidth="0.5" />
        <rect x="480" y="0" width="8" height="340" fill="#f0ece4" stroke="#e0d8cc" strokeWidth="0.5" />

        {/* Buildings */}
        <rect x="20" y="20" width="55" height="35" rx="2" fill="#d8d0c4" />
        <rect x="20" y="170" width="40" height="35" rx="2" fill="#d8d0c4" />
        <rect x="70" y="170" width="55" height="30" rx="2" fill="#d8d0c4" />
        <rect x="200" y="20" width="70" height="35" rx="2" fill="#d8d0c4" />
        <rect x="200" y="70" width="45" height="60" rx="2" fill="#d8d0c4" />
        <rect x="200" y="170" width="80" height="35" rx="2" fill="#d8d0c4" />
        <rect x="200" y="220" width="50" height="55" rx="2" fill="#d8d0c4" />
        <rect x="260" y="220" width="35" height="55" rx="2" fill="#d8d0c4" />
        <rect x="400" y="20" width="60" height="35" rx="2" fill="#d8d0c4" />
        <rect x="400" y="170" width="55" height="25" rx="2" fill="#d8d0c4" />
        <rect x="400" y="220" width="55" height="55" rx="2" fill="#d8d0c4" />
        <rect x="500" y="20" width="80" height="35" rx="2" fill="#d8d0c4" />
        <rect x="500" y="70" width="40" height="60" rx="2" fill="#d8d0c4" />
        <rect x="500" y="170" width="80" height="25" rx="2" fill="#d8d0c4" />

        {/* Road labels */}
        <text x="300" y="136" textAnchor="middle" fill="#a09080" fontSize="9" fontFamily="system-ui">MAIN ST</text>
        <text x="175" y="110" textAnchor="middle" fill="#a09080" fontSize="9" fontFamily="system-ui" transform="rotate(-90 175 110)">EMBER ST</text>

        {/* Pin shadow */}
        <ellipse cx="290" cy="162" rx="10" ry="4" fill="rgba(0,0,0,0.15)" />

        {/* Pin */}
        <path
          d="M290 108 C279 108 270 117 270 128 C270 143 290 158 290 158 C290 158 310 143 310 128 C310 117 301 108 290 108Z"
          fill="#E8873A"
          stroke="white"
          strokeWidth="2.5"
        />
        <circle cx="290" cy="127" r="6" fill="white" />

        {/* Label card */}
        <rect x="218" y="68" width="144" height="46" rx="8" fill="white" filter="url(#shadow)" />
        <text x="290" y="87" textAnchor="middle" fill="#111110" fontSize="11" fontFamily="Georgia, serif" fontWeight="700">Grill &amp; Chill</text>
        <text x="290" y="102" textAnchor="middle" fill="#7c7369" fontSize="9" fontFamily="system-ui">42 Ember Street, Brooklyn</text>

        <defs>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="rgba(0,0,0,0.12)" />
          </filter>
        </defs>
      </svg>

      {/* Open in Maps button */}
      <a
        href="https://maps.google.com/?q=42+Ember+Street+Brooklyn+NY"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-4 right-4 flex items-center gap-1.5 bg-white text-charcoal-900 text-xs font-semibold px-4 py-2 rounded-full shadow-md hover:shadow-lg transition-shadow duration-200"
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M2 6H10M7 3L10 6L7 9" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        Open in Maps
      </a>
    </div>
  );
}
