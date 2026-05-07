export function FakeChart1() {
  return (
    <svg 
      className="w-full h-auto block" 
      viewBox="0 0 680 360" 
      xmlns="http://www.w3.org/2000/svg" 
      aria-label="Graph showing discrimination against Asians vs COVID-19 lab origin beliefs"
    >
      {/* Legend */}
      <rect x="480" y="15" width="12" height="12" fill="#e07b54" rx="1"/>
      <text x="498" y="25" fontFamily="EB Garamond,serif" fontSize="11" fill="#555">A Little</text>
      <rect x="550" y="15" width="12" height="12" fill="#2d9e6b" rx="1"/>
      <text x="568" y="25" fontFamily="EB Garamond,serif" fontSize="11" fill="#555">A Moderate Amount</text>
      <rect x="480" y="32" width="12" height="12" fill="#4a90d9" rx="1"/>
      <text x="498" y="42" fontFamily="EB Garamond,serif" fontSize="11" fill="#555">A Lot</text>

      {/* Grid lines */}
      <line x1="80" y1="300" x2="640" y2="300" stroke="#ddd" strokeWidth="1"/>
      <line x1="80" y1="250" x2="640" y2="250" stroke="#eee" strokeWidth="1" strokeDasharray="4"/>
      <line x1="80" y1="200" x2="640" y2="200" stroke="#eee" strokeWidth="1" strokeDasharray="4"/>
      <line x1="80" y1="150" x2="640" y2="150" stroke="#eee" strokeWidth="1" strokeDasharray="4"/>
      <line x1="80" y1="100" x2="640" y2="100" stroke="#eee" strokeWidth="1" strokeDasharray="4"/>
      
      {/* Y axis labels */}
      <text x="72" y="304" textAnchor="end" fontFamily="DM Mono,monospace" fontSize="9" fill="#999">0</text>
      <text x="72" y="254" textAnchor="end" fontFamily="DM Mono,monospace" fontSize="9" fill="#999">500</text>
      <text x="72" y="204" textAnchor="end" fontFamily="DM Mono,monospace" fontSize="9" fill="#999">1000</text>
      <text x="72" y="154" textAnchor="end" fontFamily="DM Mono,monospace" fontSize="9" fill="#999">1500</text>
      <text x="72" y="104" textAnchor="end" fontFamily="DM Mono,monospace" fontSize="9" fill="#999">2000</text>
      <text x="20" y="200" textAnchor="middle" fontFamily="DM Mono,monospace" fontSize="9" fill="#999" transform="rotate(-90,20,200)">Count</text>

      {/* GROUP 1: "Not Intentionally Developed" */}
      <rect x="120" y="212" width="40" height="88" fill="#e07b54" rx="1"/>
      <rect x="163" y="105" width="40" height="195" fill="#2d9e6b" rx="1"/>
      <rect x="206" y="90" width="40" height="210" fill="#4a90d9" rx="1"/>

      {/* GROUP 2: "Intentionally Developed" */}
      <rect x="400" y="267" width="40" height="33" fill="#e07b54" rx="1"/>
      <rect x="443" y="190" width="40" height="110" fill="#2d9e6b" rx="1"/>
      <rect x="486" y="87" width="40" height="213" fill="#4a90d9" rx="1"/>

      {/* X axis labels */}
      <text x="183" y="320" textAnchor="middle" fontFamily="EB Garamond,serif" fontSize="11" fill="#555">Not Intentionally Developed</text>
      <text x="463" y="320" textAnchor="middle" fontFamily="EB Garamond,serif" fontSize="11" fill="#555">Intentionally Developed</text>
      <text x="360" y="345" textAnchor="middle" fontFamily="DM Mono,monospace" fontSize="9" fill="#888">Was COVID-19 Intentionally Made in a Lab?</text>
      
      {/* Divider */}
      <line x1="340" y1="95" x2="340" y2="305" stroke="#ddd" strokeWidth="1" strokeDasharray="6"/>
    </svg>
  )
}
