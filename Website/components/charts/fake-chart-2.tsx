export function FakeChart2() {
  return (
    <svg 
      className="w-full h-auto block" 
      viewBox="0 0 680 370" 
      xmlns="http://www.w3.org/2000/svg" 
      aria-label="Graph showing grandparents born outside U.S. vs path to citizenship views"
    >
      {/* Legend */}
      <rect x="420" y="15" width="12" height="12" fill="#e07b54" rx="1"/>
      <text x="438" y="25" fontFamily="EB Garamond,serif" fontSize="11" fill="#555">Favor</text>
      <rect x="490" y="15" width="12" height="12" fill="#2d9e6b" rx="1"/>
      <text x="508" y="25" fontFamily="EB Garamond,serif" fontSize="11" fill="#555">Neither Favor nor Oppose</text>
      <rect x="420" y="32" width="12" height="12" fill="#4a90d9" rx="1"/>
      <text x="438" y="42" fontFamily="EB Garamond,serif" fontSize="11" fill="#555">Oppose</text>

      {/* Log scale grid */}
      <line x1="60" y1="300" x2="620" y2="300" stroke="#ddd" strokeWidth="1"/>
      <line x1="60" y1="240" x2="620" y2="240" stroke="#eee" strokeWidth="1" strokeDasharray="4"/>
      <line x1="60" y1="180" x2="620" y2="180" stroke="#eee" strokeWidth="1" strokeDasharray="4"/>
      <line x1="60" y1="120" x2="620" y2="120" stroke="#eee" strokeWidth="1" strokeDasharray="4"/>
      
      {/* Y axis labels */}
      <text x="52" y="304" textAnchor="end" fontFamily="DM Mono,monospace" fontSize="9" fill="#999">1</text>
      <text x="52" y="244" textAnchor="end" fontFamily="DM Mono,monospace" fontSize="9" fill="#999">10</text>
      <text x="52" y="184" textAnchor="end" fontFamily="DM Mono,monospace" fontSize="9" fill="#999">100</text>
      <text x="52" y="124" textAnchor="end" fontFamily="DM Mono,monospace" fontSize="9" fill="#999">1000</text>
      <text x="18" y="210" textAnchor="middle" fontFamily="DM Mono,monospace" fontSize="8" fill="#999" transform="rotate(-90,18,210)">Count (log scale)</text>

      {/* NONE - 3 bars, width 28, gap 4 */}
      <rect x="80" y="185" width="28" height="115" fill="#e07b54" rx="1"/>
      <rect x="112" y="175" width="28" height="125" fill="#2d9e6b" rx="1"/>
      <rect x="144" y="122" width="28" height="178" fill="#4a90d9" rx="1"/>

      {/* ONE - 3 bars */}
      <rect x="195" y="205" width="28" height="95" fill="#e07b54" rx="1"/>
      <rect x="227" y="200" width="28" height="100" fill="#2d9e6b" rx="1"/>
      <rect x="259" y="180" width="28" height="120" fill="#4a90d9" rx="1"/>

      {/* TWO - 3 bars */}
      <rect x="310" y="208" width="28" height="92" fill="#e07b54" rx="1"/>
      <rect x="342" y="202" width="28" height="98" fill="#2d9e6b" rx="1"/>
      <rect x="374" y="178" width="28" height="122" fill="#4a90d9" rx="1"/>

      {/* THREE - 3 bars */}
      <rect x="425" y="240" width="28" height="60" fill="#e07b54" rx="1"/>
      <rect x="457" y="270" width="28" height="30" fill="#2d9e6b" rx="1"/>
      <rect x="489" y="185" width="28" height="115" fill="#4a90d9" rx="1"/>

      {/* ALL (FOUR) - 3 bars */}
      <rect x="540" y="200" width="28" height="100" fill="#e07b54" rx="1"/>
      <rect x="572" y="195" width="28" height="105" fill="#2d9e6b" rx="1"/>
      <rect x="604" y="175" width="28" height="125" fill="#4a90d9" rx="1"/>

      {/* X axis labels */}
      <text x="122" y="325" textAnchor="middle" fontFamily="EB Garamond,serif" fontSize="10" fill="#555">None</text>
      <text x="237" y="325" textAnchor="middle" fontFamily="EB Garamond,serif" fontSize="10" fill="#555">One</text>
      <text x="352" y="325" textAnchor="middle" fontFamily="EB Garamond,serif" fontSize="10" fill="#555">Two</text>
      <text x="467" y="325" textAnchor="middle" fontFamily="EB Garamond,serif" fontSize="10" fill="#555">Three</text>
      <text x="582" y="325" textAnchor="middle" fontFamily="EB Garamond,serif" fontSize="10" fill="#555">All Four</text>
      <text x="340" y="355" textAnchor="middle" fontFamily="DM Mono,monospace" fontSize="9" fill="#888">Number of Grandparents Born Outside of the U.S.</text>
    </svg>
  )
}
