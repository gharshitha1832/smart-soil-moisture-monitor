import React from 'react';
import { Activity, Clock, Cpu, Droplets, Gauge, Sliders } from 'lucide-react';

export default function SoilMonitor({
  moisture,
  baselineMoisture,
  onChangeMoisture,
  sensorMetrics,
  soilCondition,
  lastReadingTime,
  isRunning,
  simulationJitter,
  onToggleJitter,
}) {
  const soilColor =
    soilCondition.key === 'DRY'
      ? '#7c4a2d'
      : soilCondition.key === 'MODERATE'
      ? '#543522'
      : '#2e1d12';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="grid-4">
        <div className="stat-box">
          <div className="stat-label">Simulated Soil Moisture</div>
          <div className="stat-value" style={{ color: soilCondition.color }}>
            {moisture.toFixed(1)}%
          </div>
          <div className="stat-meta">Target Baseline: {baselineMoisture}% (Simulated)</div>
        </div>

        <div className="stat-box">
          <div className="stat-label">Soil Condition</div>
          <div className="stat-value" style={{ fontSize: '1.05rem', color: soilCondition.color }}>
            {soilCondition.label}
          </div>
          <div className="stat-meta">
            {soilCondition.key === 'DRY'
              ? '0–30% Critical Dryness'
              : soilCondition.key === 'MODERATE'
              ? '31–60% Moderate Band'
              : '61–100% Optimal Wetness'}
          </div>
        </div>

        <div className="stat-box">
          <div className="stat-label">ESP32 ADC / Voltage</div>
          <div className="stat-value" style={{ color: '#00d8ff' }}>
            {sensorMetrics.rawAdc}
          </div>
          <div className="stat-meta">Analog Pin AO: {sensorMetrics.voltage.toFixed(2)} V</div>
        </div>

        <div className="stat-box">
          <div className="stat-label">Sensor Status &amp; Sync</div>
          <div className="stat-value" style={{ fontSize: '1.05rem', color: isRunning ? '#34d399' : '#94a3b8' }}>
            {isRunning ? 'ACTIVE POLLING' : 'STANDBY'}
          </div>
          <div className="stat-meta">
            Last Reading: {lastReadingTime || 'Awaiting Start'}
          </div>
        </div>
      </div>

      <div className="grid-2">
        {/* Slider & Calibration Panel */}
        <div className="lab-panel">
          <div className="panel-header">
            <div className="panel-title">
              <Sliders size={17} color="#00d8ff" />
              Soil Moisture Sensor Simulator
            </div>
            <span className="sim-badge cyan">GPIO 34 · 12-Bit ADC</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Adjust Simulated Moisture Level (0% – 100%)
                </span>
                <span className="font-mono" style={{ color: '#00d8ff', fontWeight: 700 }}>
                  {baselineMoisture}%
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={baselineMoisture}
                onChange={(e) => onChangeMoisture(Number(e.target.value))}
                className="lab-slider"
              />
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.72rem',
                  color: 'var(--text-muted)',
                  marginTop: '0.4rem',
                }}
              >
                <span style={{ color: '#f87171' }}>0–30% DRY</span>
                <span style={{ color: '#fbbf24' }}>31–60% MODERATE</span>
                <span style={{ color: '#34d399' }}>61–100% WET</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {[12, 25, 45, 65, 85].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className="btn btn-sm"
                  onClick={() => onChangeMoisture(preset)}
                >
                  Set {preset}%
                </button>
              ))}
            </div>

            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.55rem',
                fontSize: '0.82rem',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
              }}
            >
              <input
                type="checkbox"
                checked={simulationJitter}
                onChange={(e) => onToggleJitter(e.target.checked)}
              />
              Enable realistic ±1.1% analog sensor noise around baseline while running
            </label>

            <div
              style={{
                padding: '0.7rem 0.85rem',
                borderRadius: '10px',
                background: 'rgba(0, 216, 255, 0.06)',
                border: '1px solid rgba(0, 216, 255, 0.2)',
                fontSize: '0.78rem',
                color: 'var(--text-secondary)',
              }}
            >
              <strong style={{ color: '#67e8f9' }}>Simulated vs. Physical Telemetry:</strong> All
              ADC counts (`{sensorMetrics.rawAdc}`) and voltages (`{sensorMetrics.voltage.toFixed(2)}V`)
              shown here are generated mathematically from your selected baseline rather than a
              physical USB microcontroller.
            </div>
          </div>
        </div>

        {/* Realistic Visual Soil Profile Cross-Section */}
        <div className="lab-panel">
          <div className="panel-header">
            <div className="panel-title">
              <Droplets size={17} color="#10b981" />
              Live Soil Cross-Section &amp; Probe Visualization
            </div>
            <span className={`sim-badge ${soilCondition.key.toLowerCase()}`}>
              {soilCondition.key}
            </span>
          </div>

          <div
            style={{
              background: '#050b18',
              borderRadius: '12px',
              border: '1px solid rgba(56,189,248,0.16)',
              padding: '0.75rem',
            }}
          >
            <svg viewBox="0 0 420 220" width="100%" style={{ display: 'block' }}>
              {/* Sky/Air */}
              <rect x="0" y="0" width="420" height="75" fill="#071224" />
              {/* Soil Layer */}
              <rect
                x="0"
                y="75"
                width="420"
                height="145"
                fill={soilColor}
                style={{ transition: 'fill 0.5s ease' }}
              />

              {/* Moisture Particles proportional to moisture */}
              {Array.from({ length: Math.round(moisture / 5) }).map((_, idx) => {
                const cx = 35 + ((idx * 37) % 350);
                const cy = 95 + ((idx * 29) % 105);
                return (
                  <circle
                    key={idx}
                    cx={cx}
                    cy={cy}
                    r={moisture > 60 ? 4.2 : 3}
                    fill="#38bdf8"
                    fillOpacity="0.65"
                  />
                );
              })}

              {/* Dry Soil Cracks when <= 30% */}
              {moisture <= 30 && (
                <g stroke="#2c1608" strokeWidth="2.5" fill="none">
                  <path d="M 55 75 L 70 115 L 60 155" />
                  <path d="M 150 75 L 140 120 L 160 165" />
                  <path d="M 310 75 L 325 118 L 315 170" />
                </g>
              )}

              {/* Embedded Soil Probe */}
              <rect x="180" y="25" width="60" height="42" rx="5" fill="#0f2942" stroke="#38bdf8" strokeWidth="1.5" />
              <text x="210" y="49" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono">
                LM393 PROBE
              </text>
              <rect x="192" y="67" width="10" height="105" rx="3" fill="#d97706" stroke="#fbbf24" />
              <rect x="218" y="67" width="10" height="105" rx="3" fill="#d97706" stroke="#fbbf24" />

              {/* Readout Badge */}
              <rect x="16" y="14" width="132" height="44" rx="6" fill="rgba(4,7,15,0.85)" stroke={soilCondition.color} />
              <text x="26" y="33" fill="#94a3b8" fontSize="8.5" fontFamily="JetBrains Mono">
                SATURATION
              </text>
              <text x="26" y="50" fill={soilCondition.color} fontSize="13" fontWeight="700" fontFamily="JetBrains Mono">
                {moisture.toFixed(1)}% ({soilCondition.key})
              </text>
            </svg>
          </div>

          <div
            style={{
              marginTop: '0.7rem',
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '0.76rem',
              color: 'var(--text-muted)',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
              <Cpu size={13} /> Formula: map(ADC, 4095, 1250, 0, 100)
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
              <Clock size={13} /> {lastReadingTime || 'Not polled yet'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
