import React from 'react';

export default function ESP32Board({
  x = 40,
  y = 50,
  isSelected,
  onSelect,
  isRunning,
  wifiConnected,
  gpio26High,
  rawAdc,
}) {
  return (
    <g
      transform={`translate(${x}, ${y})`}
      onClick={() => onSelect('esp32')}
      style={{ cursor: 'pointer' }}
    >
      {/* Selection Halo */}
      {isSelected && (
        <rect
          x="-6"
          y="-6"
          width="192"
          height="226"
          rx="14"
          fill="none"
          stroke="#00d8ff"
          strokeWidth="2.5"
          strokeDasharray="6 4"
        />
      )}

      {/* PCB Body */}
      <rect
        x="0"
        y="0"
        width="180"
        height="214"
        rx="10"
        fill="#0d1729"
        stroke={isSelected ? '#00d8ff' : '#334155'}
        strokeWidth="2"
      />

      {/* ESP-WROOM-32 Metal Shield */}
      <rect x="42" y="14" width="96" height="72" rx="5" fill="#94a3b8" stroke="#cbd5e1" strokeWidth="1.5" />
      <rect x="48" y="20" width="84" height="60" rx="3" fill="#64748b" />
      <text x="90" y="46" textAnchor="middle" fill="#0f172a" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">
        ESP-WROOM-32
      </text>
      <text x="90" y="60" textAnchor="middle" fill="#0f172a" fontSize="8" fontWeight="600" fontFamily="JetBrains Mono">
        Wi-Fi + Dual Core
      </text>

      {/* PCB Antenna Trace */}
      <path
        d="M52 10 L52 4 L128 4 L128 10"
        fill="none"
        stroke="#fbbf24"
        strokeWidth="2"
      />

      {/* Micro USB Port */}
      <rect x="70" y="196" width="40" height="20" rx="3" fill="#cbd5e1" stroke="#64748b" />
      <text x="90" y="209" textAnchor="middle" fill="#0f172a" fontSize="8" fontWeight="700" fontFamily="JetBrains Mono">
        USB 5V
      </text>

      {/* Status LEDs */}
      <circle cx="38" cy="184" r="4" fill={isRunning ? '#22c55e' : '#ef4444'} />
      <text x="47" y="187" fill="#94a3b8" fontSize="7.5" fontFamily="JetBrains Mono">
        PWR
      </text>

      <circle cx="88" cy="184" r="4" fill={wifiConnected ? '#00d8ff' : '#334155'} />
      <text x="96" y="187" fill="#94a3b8" fontSize="7.5" fontFamily="JetBrains Mono">
        WIFI
      </text>

      <circle cx="136" cy="184" r="4" fill={gpio26High ? '#f59e0b' : '#334155'} />
      <text x="144" y="187" fill="#94a3b8" fontSize="7.5" fontFamily="JetBrains Mono">
        IO26
      </text>

      {/* Left Pin Header */}
      {[
        { label: '3V3', py: 32, active: true, color: '#ef4444' },
        { label: 'EN', py: 54, active: false, color: '#94a3b8' },
        { label: 'GPIO34', py: 76, active: true, color: '#22c55e' },
        { label: 'GPIO35', py: 98, active: false, color: '#94a3b8' },
        { label: 'GPIO26', py: 120, active: true, color: '#00d8ff' },
        { label: 'GND', py: 142, active: true, color: '#64748b' },
        { label: 'VIN/5V', py: 164, active: true, color: '#f97316' },
      ].map((pin) => (
        <g key={pin.label}>
          <circle cx="12" cy={pin.py} r="4.5" fill={pin.active ? pin.color : '#475569'} stroke="#eab308" strokeWidth="1" />
          <text x="22" y={pin.py + 3} fill="#e2e8f0" fontSize="8.5" fontWeight="600" fontFamily="JetBrains Mono">
            {pin.label}
          </text>
        </g>
      ))}

      {/* Right Pin Header */}
      {[
        { label: 'GND', py: 32 },
        { label: 'GPIO23', py: 54 },
        { label: 'GPIO22', py: 76 },
        { label: 'TXD0', py: 98 },
        { label: 'RXD0', py: 120 },
        { label: 'GPIO21', py: 142 },
        { label: 'GPIO19', py: 164 },
      ].map((pin) => (
        <g key={pin.label}>
          <circle cx="168" cy={pin.py} r="4" fill="#475569" stroke="#eab308" strokeWidth="1" />
          <text x="158" y={pin.py + 3} textAnchor="end" fill="#64748b" fontSize="8" fontFamily="JetBrains Mono">
            {pin.label}
          </text>
        </g>
      ))}

      {/* Live ADC Readout Pill */}
      <rect x="44" y="96" width="92" height="44" rx="6" fill="#040812" stroke="rgba(0,216,255,0.35)" />
      <text x="90" y="113" textAnchor="middle" fill="#00d8ff" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono">
        ESP32 DEVKIT V1
      </text>
      <text x="90" y="128" textAnchor="middle" fill="#34d399" fontSize="9" fontFamily="JetBrains Mono">
        ADC34: {rawAdc}
      </text>
    </g>
  );
}
