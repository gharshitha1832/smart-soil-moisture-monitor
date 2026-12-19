import React, { useState } from 'react';
import { CheckCircle2, GitBranch, ShieldCheck, Zap } from 'lucide-react';
import { CIRCUIT_CONNECTIONS } from '../data/labData';

export default function CircuitView({
  isWired,
  onAutoWire,
  circuitVerified,
  onVerifyCircuit,
}) {
  const [selectedWireId, setSelectedWireId] = useState(CIRCUIT_CONNECTIONS[2].id);
  const selectedWire =
    CIRCUIT_CONNECTIONS.find((w) => w.id === selectedWireId) || CIRCUIT_CONNECTIONS[0];

  const groups = ['Soil Moisture Sensor', 'Relay Module', 'Water Pump Power Loop'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="lab-panel">
        <div className="panel-header">
          <div>
            <div className="panel-title">
              <GitBranch size={18} color="#00d8ff" />
              Circuit Schematic &amp; Pin Mapping Verification
            </div>
            <div className="panel-subtitle">
              ESP32 DevKit V1 + Soil Moisture Sensor (GPIO 34) + 5V Relay (GPIO 26) + Isolated DC Pump Loop
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-cyan" onClick={onAutoWire}>
              <Zap size={14} />
              {isWired ? 'Wires Active' : 'Connect All Wires'}
            </button>
            <button type="button" className="btn btn-start" onClick={onVerifyCircuit}>
              <CheckCircle2 size={14} />
              {circuitVerified ? 'Verified ✓' : 'Verify Circuit'}
            </button>
          </div>
        </div>

        {/* Clean Engineering Block Schematic */}
        <div className="circuit-canvas-box" style={{ padding: '1rem', marginBottom: '1rem' }}>
          <svg viewBox="0 0 880 260" width="100%" style={{ display: 'block' }}>
            {/* Soil Moisture Sensor Block */}
            <rect x="24" y="45" width="190" height="170" rx="10" fill="#091a30" stroke="#10b981" strokeWidth="2" />
            <text x="119" y="70" textAnchor="middle" fill="#6ee7b7" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">
              SOIL MOISTURE SENSOR
            </text>
            <text x="195" y="106" textAnchor="end" fill="#fca5a5" fontSize="10" fontFamily="JetBrains Mono">VCC →</text>
            <text x="195" y="142" textAnchor="end" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">GND →</text>
            <text x="195" y="178" textAnchor="end" fill="#6ee7b7" fontSize="10" fontFamily="JetBrains Mono">AO →</text>

            {/* ESP32 Block */}
            <rect x="290" y="30" width="220" height="200" rx="12" fill="#0b182e" stroke="#00d8ff" strokeWidth="2.2" />
            <text x="400" y="56" textAnchor="middle" fill="#67e8f9" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono">
              ESP32 DEVKIT V1
            </text>
            <text x="305" y="106" fill="#fca5a5" fontSize="10" fontFamily="JetBrains Mono">3V3</text>
            <text x="305" y="142" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">GND</text>
            <text x="305" y="178" fill="#6ee7b7" fontSize="10" fontFamily="JetBrains Mono">GPIO 34 (ADC1)</text>

            <text x="495" y="98" textAnchor="end" fill="#fdba74" fontSize="10" fontFamily="JetBrains Mono">5V / VIN</text>
            <text x="495" y="138" textAnchor="end" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">GND</text>
            <text x="495" y="178" textAnchor="end" fill="#00d8ff" fontSize="10" fontFamily="JetBrains Mono">GPIO 26 (OUT)</text>

            {/* Relay + Pump Block */}
            <rect x="590" y="45" width="265" height="170" rx="10" fill="#0b162a" stroke="#f59e0b" strokeWidth="2" />
            <text x="722" y="70" textAnchor="middle" fill="#fcd34d" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">
              5V RELAY + DC PUMP
            </text>
            <text x="605" y="98" fill="#fdba74" fontSize="10" fontFamily="JetBrains Mono">← VCC</text>
            <text x="605" y="138" fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">← GND</text>
            <text x="605" y="178" fill="#00d8ff" fontSize="10" fontFamily="JetBrains Mono">← IN</text>

            <rect x="690" y="95" width="145" height="96" rx="8" fill="#071222" stroke="#38bdf8" strokeWidth="1.5" />
            <text x="762" y="122" textAnchor="middle" fill="#bae6fd" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono">
              ISOLATED PUMP LOOP
            </text>
            <text x="762" y="145" textAnchor="middle" fill="#fde047" fontSize="9.5" fontFamily="JetBrains Mono">
              Ext 9V/12V PSU (+) → COM
            </text>
            <text x="762" y="164" textAnchor="middle" fill="#38bdf8" fontSize="9.5" fontFamily="JetBrains Mono">
              Relay NO → Pump (+)
            </text>
            <text x="762" y="181" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontFamily="JetBrains Mono">
              Pump (−) → PSU (−)
            </text>

            {/* Schematic Wires */}
            <g strokeWidth="3" fill="none">
              <line x1="214" y1="102" x2="290" y2="102" stroke="#ef4444" />
              <line x1="214" y1="138" x2="290" y2="138" stroke="#64748b" />
              <line x1="214" y1="174" x2="290" y2="174" stroke="#22c55e" />
              <line x1="510" y1="94" x2="590" y2="94" stroke="#f97316" />
              <line x1="510" y1="134" x2="590" y2="134" stroke="#64748b" />
              <line x1="510" y1="174" x2="590" y2="174" stroke="#00d8ff" />
            </g>
          </svg>
        </div>

        {/* Highlighted Selected Wire Info */}
        <div
          style={{
            padding: '0.75rem 0.95rem',
            borderRadius: '10px',
            background: 'rgba(0, 216, 255, 0.07)',
            border: `1px solid ${selectedWire.wireColor}`,
            marginBottom: '1rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.6rem',
          }}
        >
          <div>
            <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#f8fafc' }}>
              Active Trace: {selectedWire.from} ➔ {selectedWire.to}
            </div>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
              {selectedWire.description}
            </div>
          </div>
          <span className="sim-badge cyan">
            {selectedWire.colorName} · {selectedWire.signalType}
          </span>
        </div>

        {/* Pin-to-Pin Connection Tables */}
        <div className="grid-3">
          {groups.map((grp) => (
            <div key={grp} className="stat-box" style={{ padding: '0.8rem' }}>
              <div
                style={{
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  color: '#f8fafc',
                  marginBottom: '0.55rem',
                }}
              >
                {grp}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {CIRCUIT_CONNECTIONS.filter((c) => c.group === grp).map((wire) => (
                  <button
                    key={wire.id}
                    type="button"
                    onClick={() => setSelectedWireId(wire.id)}
                    style={{
                      textAlign: 'left',
                      padding: '0.5rem 0.6rem',
                      borderRadius: '8px',
                      background:
                        selectedWireId === wire.id
                          ? 'rgba(0, 216, 255, 0.12)'
                          : 'rgba(5, 10, 22, 0.7)',
                      border:
                        selectedWireId === wire.id
                          ? `1px solid ${wire.wireColor}`
                          : '1px solid rgba(56,189,248,0.12)',
                      cursor: 'pointer',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.4rem',
                      }}
                    >
                      <span className="font-mono" style={{ fontSize: '0.75rem', fontWeight: 600 }}>
                        {wire.from} → {wire.to}
                      </span>
                      <span
                        style={{
                          width: '12px',
                          height: '12px',
                          borderRadius: '3px',
                          background: wire.wireColor,
                          flexShrink: 0,
                        }}
                      />
                    </div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                      {wire.colorName} · {wire.signalType}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: '1rem',
            padding: '0.75rem 0.95rem',
            borderRadius: '10px',
            background: 'rgba(245, 158, 11, 0.08)',
            border: '1px solid rgba(245, 158, 11, 0.3)',
            display: 'flex',
            gap: '0.6rem',
            alignItems: 'flex-start',
            fontSize: '0.8rem',
            color: '#fde68a',
          }}
        >
          <ShieldCheck size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
          <div>
            <strong>Hardware Safety Note:</strong> Never power a DC water pump directly from an ESP32
            GPIO pin. The relay module isolates the 3.3V logic microcontroller from the external
            9V/12V motor power loop and protects the ESP32 against inductive kickback currents.
          </div>
        </div>
      </div>
    </div>
  );
}
