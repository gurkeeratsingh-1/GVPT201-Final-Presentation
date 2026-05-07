export function RealChart1() {
  return (
    <svg 
      className="w-full h-auto block" 
      viewBox="0 0 680 320" 
      xmlns="http://www.w3.org/2000/svg" 
      aria-label="Real Graph 1 bar chart showing discrimination against Asians vs thoughts on if COVID-19 was intentionally made"
    >
      {/* Grid lines */}
      <line x1="80" y1="270" x2="640" y2="270" stroke="#ddd" strokeWidth="1"/>
      <line x1="80" y1="220" x2="640" y2="220" stroke="#eee" strokeWidth="1" strokeDasharray="4"/>
      <line x1="80" y1="170" x2="640" y2="170" stroke="#eee" strokeWidth="1" strokeDasharray="4"/>
      <line x1="80" y1="120" x2="640" y2="120" stroke="#eee" strokeWidth="1" strokeDasharray="4"/>
      <line x1="80" y1="70" x2="640" y2="70" stroke="#eee" strokeWidth="1" strokeDasharray="4"/>
      
      {/* Y axis labels */}
      <text x="72" y="274" textAnchor="end" fontFamily="DM Mono,monospace" fontSize="9" fill="#999">0</text>
      <text x="72" y="224" textAnchor="end" fontFamily="DM Mono,monospace" fontSize="9" fill="#999">500</text>
      <text x="72" y="174" textAnchor="end" fontFamily="DM Mono,monospace" fontSize="9" fill="#999">1000</text>
      <text x="72" y="124" textAnchor="end" fontFamily="DM Mono,monospace" fontSize="9" fill="#999">1500</text>
      
      {/* Y axis label */}
      <text x="20" y="170" textAnchor="middle" fontFamily="DM Mono,monospace" fontSize="9" fill="#999" transform="rotate(-90,20,170)">Count</text>

      {/* GROUP 1: Intentionally Developed */}
      <rect x="110" y="210" width="28" height="60" fill="#e07b54" rx="1"/>
      <rect x="141" y="83" width="28" height="187" fill="#c8b400" rx="1"/>
      <rect x="172" y="165" width="28" height="105" fill="#2d9e6b" rx="1"/>
      <rect x="203" y="261" width="28" height="9" fill="#4a90d9" rx="1"/>
      <rect x="234" y="264" width="28" height="6" fill="#d45fcf" rx="1"/>

      {/* GROUP 2: Not Intentionally Developed */}
      <rect x="390" y="209" width="28" height="61" fill="#e07b54" rx="1"/>
      <rect x="421" y="89" width="28" height="181" fill="#c8b400" rx="1"/>
      <rect x="452" y="70" width="28" height="200" fill="#2d9e6b" rx="1"/>
      <rect x="483" y="222" width="28" height="48" fill="#4a90d9" rx="1"/>
      <rect x="514" y="245" width="28" height="25" fill="#d45fcf" rx="1"/>

      {/* X axis labels */}
      <text x="187" y="290" textAnchor="middle" fontFamily="EB Garamond,serif" fontSize="11" fill="#555">Intentionally Developed</text>
      <text x="467" y="290" textAnchor="middle" fontFamily="EB Garamond,serif" fontSize="11" fill="#555">Not Intentionally Developed</text>
      <text x="360" y="310" textAnchor="middle" fontFamily="DM Mono,monospace" fontSize="9" fill="#888">Was COVID-19 Intentionally Made in a Lab?</text>

      {/* Divider */}
      <line x1="340" y1="65" x2="340" y2="275" stroke="#ddd" strokeWidth="1" strokeDasharray="6"/>
    </svg>
  )
}
