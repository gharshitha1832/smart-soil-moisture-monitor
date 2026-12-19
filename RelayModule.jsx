import React from 'react';

export default function RelayModule({
  x = 300,
  y = 260,
  isSelected,
  onSelect,
  relayActive,
}) {
  return (
    <g
      transform={`translate(${x}, ${y})`}
      onClick={() => onSelect('relay')}
      style={{ cursor: 'pointer' }}
    >
      {isSelected && (
        <rect
          x="-6"
          y="-6"
          width="172"
          height="122"
          rx="12"
          fill="none"
          stroke="#f59e0b"
          strokeWidth="2.5"
          strokeDasharray="6 4"
        />
      )}

      {/* Relay PCB */}
      <rect
        x="0"
        y="0"
        width="160"
        height="110"
        rx="8"
        fill="#0d1b2a"
        stroke={isSelected ? '#f59e0b' : '#475569'}
        strokeWidth="2"
      />

      {/* Blue Songle Relay Cube */}
      <rect x="44" y="14" width="76" height="50" rx="4" fill="#1d4ed8" stroke="#60a5fa" strokeWidth="1.5" />
      <text x="82" y="34" textAnchor="middle" fill="#eff6ff" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono">
        5V RELAY
      </text>
      <text x="82" y="48" textAnchor="middle" fill="#bfdbfe" fontSize="8" fontFamily="JetBrains Mono">
        {relayActive ? 'COIL: ON (NO)' : 'COIL: OFF'}
      </text>

      {/* Relay Activation LED */}
      <circle cx="24" cy="24" r="4.5" fill={relayActive ? '#22c55e' : '#334155'} />
      <text x="24" y="36" textAnchor="middle" fill="#94a3b8" fontSize="7" fontFamily="JetBrains Mono">
        ACT
      </text>

      {/* Control Input Pins (Left Side) */}
      {[
        { label: 'VCC', py: 54, color: '#f97316' },
        { label: 'GND', py: 74, color: '#64748b' },
        { label: 'IN', py: 94, color: '#00d8ff' },
      ].map((pin) => (
        <g key={pin.label}>
          <circle cx="12" cy={pin.py} r="4" fill={pin.color} stroke="#eab308" strokeWidth="1" />
          <text x="22" y={pin.py + 3} fill="#e2e8f0" fontSize="8" fontWeight="600" fontFamily="JetBrains Mono">
            {pin.label}
          </text>
        </g>
      ))}

      {/* Screw Terminals (Right Side: NC, COM, NO) */}
      <rect x="130" y="16" width="24" height="78" rx="3" fill="#15803d" stroke="#22c55e" strokeWidth="1" />
      {[
        { label: 'NC', py: 30 },
        { label: 'COM', py: 55 },
        { label: 'NO', py: 80 },
      ].map((term) => (
        <g key={term.label}>
          <circle cx="142" cy={term.py} r="5" fill="#94a3b8" stroke="#1e293b" />
          <text x="124" y={term.py + 3} textAnchor="end" fill="#e2e8f0" fontSize="7.5" fontWeight="700" fontFamily="JetBrains Mono">
            {term.label}
          </text>
        </g>
      ))}
    </g>
  );
}
