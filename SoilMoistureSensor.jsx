import React from 'react';

export default function SoilMoistureSensor({
  x = 300,
  y = 40,
  isSelected,
  onSelect,
  moisture,
  voltage,
  isRunning,
}) {
  return (
    <g
      transform={`translate(${x}, ${y})`}
      onClick={() => onSelect('soilSensor')}
      style={{ cursor: 'pointer' }}
    >
      {isSelected && (
        <rect
          x="-6"
          y="-6"
          width="152"
          height="162"
          rx="12"
          fill="none"
          stroke="#10b981"
          strokeWidth="2.5"
          strokeDasharray="6 4"
        />
      )}

      {/* LM393 Comparator PCB */}
      <rect
        x="0"
        y="0"
        width="140"
        height="86"
        rx="8"
        fill="#0b2239"
        stroke={isSelected ? '#10b981' : '#1e40af'}
        strokeWidth="2"
      />
      <text x="70" y="18" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono">
        SOIL SENSOR
      </text>
      <text x="70" y="30" textAnchor="middle" fill="#38bdf8" fontSize="8" fontFamily="JetBrains Mono">
        AO: {voltage.toFixed(2)}V ({moisture.toFixed(0)}%)
      </text>

      {/* LM393 IC & Potentiometer */}
      <rect x="20" y="38" width="24" height="16" rx="2" fill="#1e293b" stroke="#64748b" />
      <circle cx="94" cy="46" r="10" fill="#2563eb" stroke="#93c5fd" strokeWidth="1.5" />
      <line x1="88" y1="46" x2="100" y2="46" stroke="#fff" strokeWidth="2" />

      {/* Sensor LEDs */}
      <circle cx="118" cy="40" r="3.5" fill={isRunning ? '#22c55e' : '#334155'} />
      <circle cx="118" cy="54" r="3.5" fill={moisture <= 30 ? '#ef4444' : '#334155'} />

      {/* Pin Header Bottom */}
      {[
        { label: 'VCC', px: 24, color: '#ef4444' },
        { label: 'GND', px: 54, color: '#64748b' },
        { label: 'DO', px: 84, color: '#94a3b8' },
        { label: 'AO', px: 114, color: '#22c55e' },
      ].map((pin) => (
        <g key={pin.label}>
          <circle cx={pin.px} cy="78" r="4" fill={pin.color} stroke="#eab308" strokeWidth="1" />
          <text x={pin.px} y="69" textAnchor="middle" fill="#cbd5e1" fontSize="7.5" fontWeight="600" fontFamily="JetBrains Mono">
            {pin.label}
          </text>
        </g>
      ))}

      {/* Fork Probe Electrodes */}
      <rect x="36" y="86" width="16" height="58" rx="4" fill="#d97706" stroke="#fbbf24" strokeWidth="1" />
      <rect x="88" y="86" width="16" height="58" rx="4" fill="#d97706" stroke="#fbbf24" strokeWidth="1" />
      <rect x="36" y="130" width="16" height="14" rx="3" fill="#b45309" />
      <rect x="88" y="130" width="16" height="14" rx="3" fill="#b45309" />
      <text x="70" y="118" textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="JetBrains Mono">
        PROBE
      </text>
    </g>
  );
}
