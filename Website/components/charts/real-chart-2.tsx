export function RealChart2() {
  return (
    <svg 
      className="w-full h-auto block" 
      viewBox="0 0 680 370" 
      xmlns="http://www.w3.org/2000/svg" 
      aria-label="Real Graph 2 bar chart showing grandparents born outside US vs favor/opposition of path to citizenship"
    >
      {/* Legend */}
      <g fontFamily="EB Garamond,serif" fontSize="9" fill="#555">
        <rect x="60" y="10" width="10" height="10" fill="#e07b54" rx="1"/>
        <text x="74" y="19">Strongly Favor</text>
        <rect x="150" y="10" width="10" height="10" fill="#f0c040" rx="1"/>
        <text x="164" y="19">Somewhat Favor</text>
        <rect x="260" y="10" width="10" height="10" fill="#2d9e6b" rx="1"/>
        <text x="274" y="19">Neither</text>
        <rect x="330" y="10" width="10" height="10" fill="#4a90d9" rx="1"/>
        <text x="344" y="19">Somewhat Oppose</text>
        <rect x="455" y="10" width="10" height="10" fill="#d45fcf" rx="1"/>
        <text x="469" y="19">Strongly Oppose</text>
        <rect x="565" y="10" width="10" height="10" fill="#a0789a" rx="1"/>
        <text x="579" y="19">Not Sure</text>
        <rect x="630" y="10" width="10" height="10" fill="#8b1a1a" rx="1"/>
        <text x="644" y="19">Skipped</text>
      </g>

      {/* Grid lines */}
      <line x1="60" y1="300" x2="660" y2="300" stroke="#ddd" strokeWidth="1"/>
      <line x1="60" y1="250" x2="660" y2="250" stroke="#eee" strokeWidth="1" strokeDasharray="4"/>
      <line x1="60" y1="200" x2="660" y2="200" stroke="#eee" strokeWidth="1" strokeDasharray="4"/>
      <line x1="60" y1="150" x2="660" y2="150" stroke="#eee" strokeWidth="1" strokeDasharray="4"/>
      <line x1="60" y1="100" x2="660" y2="100" stroke="#eee" strokeWidth="1" strokeDasharray="4"/>
      <line x1="60" y1="50" x2="660" y2="50" stroke="#eee" strokeWidth="1" strokeDasharray="4"/>
      
      {/* Y axis labels */}
      <text x="52" y="304" textAnchor="end" fontFamily="DM Mono,monospace" fontSize="9" fill="#999">0</text>
      <text x="52" y="254" textAnchor="end" fontFamily="DM Mono,monospace" fontSize="9" fill="#999">500</text>
      <text x="52" y="204" textAnchor="end" fontFamily="DM Mono,monospace" fontSize="9" fill="#999">1000</text>
      <text x="52" y="154" textAnchor="end" fontFamily="DM Mono,monospace" fontSize="9" fill="#999">1500</text>
      <text x="52" y="104" textAnchor="end" fontFamily="DM Mono,monospace" fontSize="9" fill="#999">2000</text>
      <text x="20" y="175" textAnchor="middle" fontFamily="DM Mono,monospace" fontSize="9" fill="#999" transform="rotate(-90,20,175)">Count</text>

      {/* NONE - 7 bars, width 14 */}
      <rect x="70" y="90" width="14" height="210" fill="#e07b54" rx="1"/>
      <rect x="86" y="230" width="14" height="70" fill="#f0c040" rx="1"/>
      <rect x="102" y="260" width="14" height="40" fill="#2d9e6b" rx="1"/>
      <rect x="118" y="240" width="14" height="60" fill="#4a90d9" rx="1"/>
      <rect x="134" y="270" width="14" height="30" fill="#d45fcf" rx="1"/>
      <rect x="150" y="280" width="14" height="20" fill="#a0789a" rx="1"/>
      <rect x="166" y="285" width="14" height="15" fill="#8b1a1a" rx="1"/>
      <text x="118" y="320" textAnchor="middle" fontFamily="EB Garamond,serif" fontSize="10" fill="#555">None</text>

      {/* ONE - 7 bars */}
      <rect x="200" y="140" width="14" height="160" fill="#e07b54" rx="1"/>
      <rect x="216" y="240" width="14" height="60" fill="#f0c040" rx="1"/>
      <rect x="232" y="270" width="14" height="30" fill="#2d9e6b" rx="1"/>
      <rect x="248" y="260" width="14" height="40" fill="#4a90d9" rx="1"/>
      <rect x="264" y="285" width="14" height="15" fill="#d45fcf" rx="1"/>
      <rect x="280" y="290" width="14" height="10" fill="#a0789a" rx="1"/>
      <rect x="296" y="292" width="14" height="8" fill="#8b1a1a" rx="1"/>
      <text x="248" y="320" textAnchor="middle" fontFamily="EB Garamond,serif" fontSize="10" fill="#555">One</text>

      {/* TWO - 7 bars */}
      <rect x="330" y="145" width="14" height="155" fill="#e07b54" rx="1"/>
      <rect x="346" y="245" width="14" height="55" fill="#f0c040" rx="1"/>
      <rect x="362" y="275" width="14" height="25" fill="#2d9e6b" rx="1"/>
      <rect x="378" y="265" width="14" height="35" fill="#4a90d9" rx="1"/>
      <rect x="394" y="288" width="14" height="12" fill="#d45fcf" rx="1"/>
      <rect x="410" y="292" width="14" height="8" fill="#a0789a" rx="1"/>
      <rect x="426" y="294" width="14" height="6" fill="#8b1a1a" rx="1"/>
      <text x="378" y="320" textAnchor="middle" fontFamily="EB Garamond,serif" fontSize="10" fill="#555">Two</text>

      {/* THREE - 7 bars */}
      <rect x="460" y="270" width="14" height="30" fill="#e07b54" rx="1"/>
      <rect x="476" y="282" width="14" height="18" fill="#f0c040" rx="1"/>
      <rect x="492" y="290" width="14" height="10" fill="#2d9e6b" rx="1"/>
      <rect x="508" y="288" width="14" height="12" fill="#4a90d9" rx="1"/>
      <rect x="524" y="294" width="14" height="6" fill="#d45fcf" rx="1"/>
      <rect x="540" y="296" width="14" height="4" fill="#a0789a" rx="1"/>
      <rect x="556" y="297" width="14" height="3" fill="#8b1a1a" rx="1"/>
      <text x="508" y="320" textAnchor="middle" fontFamily="EB Garamond,serif" fontSize="10" fill="#555">Three</text>

      {/* ALL - 7 bars */}
      <rect x="590" y="230" width="14" height="70" fill="#e07b54" rx="1"/>
      <rect x="606" y="262" width="14" height="38" fill="#f0c040" rx="1"/>
      <rect x="622" y="280" width="14" height="20" fill="#2d9e6b" rx="1"/>
      <rect x="638" y="275" width="14" height="25" fill="#4a90d9" rx="1"/>
      <rect x="654" y="290" width="14" height="10" fill="#d45fcf" rx="1"/>
      <rect x="670" y="294" width="14" height="6" fill="#a0789a" rx="1"/>
      <rect x="686" y="296" width="14" height="4" fill="#8b1a1a" rx="1"/>
      <text x="638" y="320" textAnchor="middle" fontFamily="EB Garamond,serif" fontSize="10" fill="#555">All</text>
      
      {/* X axis label */}
      <text x="360" y="350" textAnchor="middle" fontFamily="DM Mono,monospace" fontSize="9" fill="#888">Number of Grandparents Born Outside of the U.S.</text>
    </svg>
  )
}
