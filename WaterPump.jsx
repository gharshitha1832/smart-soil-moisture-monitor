import React from 'react';

export default function WaterPump({
  x = 535,
  y = 265,
  isSelected,
  onSelect,
  pumpOn,
}) {
  return (
    <g
      transform={`translate(${x}, ${y})`}
      onClick={() => onSelect('pump')}
      style={{ cursor: 'pointer' }}
    >
      {isSelected && (
        <rect
          x="-6"
          y="-6"
          width="148"
          height="112"
          rx="12"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="2.5"
          strokeDasharray="6 4"
        />
      )}

      {/* Pump Body */}
      <rect
        x="16"
        y="12"
        width="104"
        height="76"
        rx="12"
        fill="#0f172a"
        stroke={pumpOn ? '#00d8ff' : '#475569'}
        strokeWidth="2.2"
      />

      {/* Impeller Housing */}
      <circle
        cx="56"
        cy="50"
        r="24"
        fill="#071224"
        stroke={pumpOn ? '#38bdf8' : '#334155'}
        strokeWidth="2"
      />
      <g transform="translate(56, 50)">
        <g className={pumpOn ? 'impeller-spinning' : ''}>
          <line x1="-14" y1="0" x2="14" y2="0" stroke={pumpOn ? '#00d8ff' : '#64748b'} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="0" y1="-14" x2="0" y2="14" stroke={pumpOn ? '#00d8ff' : '#64748b'} strokeWidth="3.5" strokeLinecap="round" />
        </g>
        <circle cx="0" cy="0" r="5" fill="#e2e8f0" />
      </g>

      {/* Outlet Nozzle */}
      <rect x="48" y="-2" width="16" height="16" rx="3" fill="#334155" stroke="#64748b" />

      {/* Labels */}
      <text x="98" y="36" textAnchor="middle" fill="#e2e8f0" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono">
        DC PUMP
      </text>
      <text
        x="98"
        y="50"
        textAnchor="middle"
        fill={pumpOn ? '#22c55e' : '#94a3b8'}
        fontSize="8.5"
        fontWeight="700"
        fontFamily="JetBrains Mono"
      >
        {pumpOn ? 'RUNNING' : 'IDLE'}
      </text>
      <text x="98" y="64" textAnchor="middle" fill="#64748b" fontSize="7" fontFamily="JetBrains Mono">
        (SIMULATED)
      </text>

      {/* Pump Terminal Pins */}
      <circle cx="24" cy="88" r="4" fill="#38bdf8" stroke="#eab308" strokeWidth="1" />
      <text x="24" y="100" textAnchor="middle" fill="#cbd5e1" fontSize="7.5" fontFamily="JetBrains Mono">
        +VCC
      </text>

      <circle cx="108" cy="88" r="4" fill="#475569" stroke="#eab308" strokeWidth="1" />
      <text x="108" y="100" textAnchor="middle" fill="#cbd5e1" fontSize="7.5" fontFamily="JetBrains Mono">
        −GND
      </text>
    </g>
  );
}
