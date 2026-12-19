import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Droplets,
  Info,
  Sliders,
  Zap,
} from 'lucide-react';
import { HARDWARE_COMPONENTS } from '../data/labData';
import ComponentSidebar from './ComponentSidebar';
import ESP32Board from './ESP32Board';
import SoilMoistureSensor from './SoilMoistureSensor';
import RelayModule from './RelayModule';
import WaterPump from './WaterPump';

export default function LabWorkspace({
  placedComponents,
  onToggleComponent,
  onPlaceAll,
  isWired,
  onAutoWire,
  circuitVerified,
  onVerifyCircuit,
  selectedComponentId,
  onSelectComponent,
  isRunning,
  moisture,
  baselineMoisture,
  onChangeMoisture,
  sensorMetrics,
  soilCondition,
  pumpOn,
  mode,
  onSwitchMode,
  onStartManualPump,
  onStopManualPump,
  wifiStatus,
  tankLevel,
  lowThreshold,
  targetMoisture,
}) {
  const selectedComp = HARDWARE_COMPONENTS[selectedComponentId] || HARDWARE_COMPONENTS.esp32;
  const allPlaced = Object.values(placedComponents).every(Boolean);

  // Determine plant droop angle & leaf color from soilCondition
  const droopAngle =
    soilCondition.key === 'DRY' ? 24 : soilCondition.key === 'MODERATE' ? 8 : 0;
  const leafFill =
    soilCondition.key === 'DRY'
      ? '#a16207'
      : soilCondition.key === 'MODERATE'
      ? '#22c55e'
      : '#10b981';
  const soilFill =
    soilCondition.key === 'DRY'
      ? '#7c4a2d'
      : soilCondition.key === 'MODERATE'
      ? '#543522'
      : '#2e1d12';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Top Status Banner */}
      <div
        className="lab-panel"
        style={{
          padding: '0.75rem 1rem',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
          <span className={`sim-badge ${allPlaced ? 'running' : 'moderate'}`}>
            {allPlaced ? <CheckCircle2 size={12} /> : <AlertTriangle size={12} />}
            Components: {Object.values(placedComponents).filter(Boolean).length}/7 Placed
          </span>
          <span className={`sim-badge ${isWired ? 'cyan' : 'stopped'}`}>
            Wiring: {isWired ? 'All Jumpers Connected' : 'Not Wired'}
          </span>
          <span className={`sim-badge ${circuitVerified ? 'running' : 'stopped'}`}>
            Diagnostics: {circuitVerified ? 'Verified OK' : 'Pending Check'}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.78rem' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Irrigation Mode:</span>
            <button
              type="button"
              className={`btn btn-sm ${mode === 'AUTOMATIC' ? 'btn-cyan' : ''}`}
              onClick={() => onSwitchMode('AUTOMATIC')}
            >
              Automatic
            </button>
            <button
              type="button"
              className={`btn btn-sm ${mode === 'MANUAL' ? 'btn-cyan' : ''}`}
              onClick={() => onSwitchMode('MANUAL')}
            >
              Manual
            </button>
          </div>
        </div>
      </div>

      {/* Main 2-column split: Component Palette + Interactive Bench */}
      <div className="lab-split">
        <ComponentSidebar
          placedComponents={placedComponents}
          onToggleComponent={onToggleComponent}
          selectedComponentId={selectedComponentId}
          onSelectComponent={onSelectComponent}
          onPlaceAll={onPlaceAll}
          onAutoWire={onAutoWire}
          isWired={isWired}
          onVerifyCircuit={onVerifyCircuit}
          circuitVerified={circuitVerified}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Interactive Electronics SVG Workbench */}
          <div className="lab-panel" style={{ padding: '0.85rem' }}>
            <div className="panel-header" style={{ marginBottom: '0.65rem' }}>
              <div>
                <div className="panel-title">
                  <Zap size={17} color="#00d8ff" />
                  Interactive Virtual Smart Agriculture Bench
                </div>
                <div className="panel-subtitle">
                  Simulated hardware layout · Click any module to inspect pins &amp; specifications
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                {mode === 'MANUAL' && (
                  <>
                    <button
                      type="button"
                      className="btn btn-sm btn-start"
                      onClick={onStartManualPump}
                      disabled={pumpOn}
                    >
                      Start Pump (Demo)
                    </button>
                    <button
                      type="button"
                      className="btn btn-sm btn-stop"
                      onClick={onStopManualPump}
                      disabled={!pumpOn}
                    >
                      Stop Pump
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="circuit-canvas-box">
              <svg
                viewBox="0 0 920 450"
                width="100%"
                style={{ display: 'block', minHeight: '340px' }}
                role="img"
                aria-label="Interactive ESP32 Smart Soil Moisture and Automatic Irrigation Circuit"
              >
                {/* Breadboard */}
                {placedComponents.breadboard && (
                  <g
                    transform="translate(240, 175)"
                    onClick={() => onSelectComponent('breadboard')}
                    style={{ cursor: 'pointer' }}
                  >
                    {selectedComponentId === 'breadboard' && (
                      <rect
                        x="-5"
                        y="-5"
                        width="230"
                        height="70"
                        rx="10"
                        fill="none"
                        stroke="#94a3b8"
                        strokeWidth="2"
                        strokeDasharray="5 3"
                      />
                    )}
                    <rect
                      x="0"
                      y="0"
                      width="220"
                      height="60"
                      rx="6"
                      fill="#e2e8f0"
                      stroke="#64748b"
                      strokeWidth="2"
                    />
                    <line x1="12" y1="12" x2="208" y2="12" stroke="#ef4444" strokeWidth="2" />
                    <line x1="12" y1="22" x2="208" y2="22" stroke="#2563eb" strokeWidth="2" />
                    <text x="110" y="42" textAnchor="middle" fill="#1e293b" fontSize="9" fontWeight="700" fontFamily="JetBrains Mono">
                      BREADBOARD (+3V3 / GND BUS)
                    </text>
                    <text x="110" y="53" textAnchor="middle" fill="#475569" fontSize="7.5" fontFamily="JetBrains Mono">
                      Common Ground &amp; Power Distribution
                    </text>
                  </g>
                )}

                {/* External Pump Power Supply (9V-12V) */}
                {placedComponents.pump && (
                  <g transform="translate(520, 385)">
                    <rect x="0" y="0" width="160" height="48" rx="6" fill="#111827" stroke="#eab308" strokeWidth="1.5" />
                    <text x="80" y="19" textAnchor="middle" fill="#fde047" fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono">
                      EXTERNAL PUMP PSU (9V DC)
                    </text>
                    <text x="80" y="34" textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="JetBrains Mono">
                      Isolated from ESP32 Logic
                    </text>
                    <circle cx="20" cy="24" r="4" fill="#eab308" />
                    <circle cx="140" cy="24" r="4" fill="#475569" />
                  </g>
                )}

                {/* Water Reservoir Tank */}
                {placedComponents.waterSystem && (
                  <g
                    transform="translate(720, 260)"
                    onClick={() => onSelectComponent('waterSystem')}
                    style={{ cursor: 'pointer' }}
                  >
                    {selectedComponentId === 'waterSystem' && (
                      <rect
                        x="-5"
                        y="-5"
                        width="160"
                        height="160"
                        rx="12"
                        fill="none"
                        stroke="#0ea5e9"
                        strokeWidth="2"
                        strokeDasharray="5 3"
                      />
                    )}
                    <rect
                      x="0"
                      y="0"
                      width="150"
                      height="150"
                      rx="10"
                      fill="#071326"
                      stroke="#38bdf8"
                      strokeWidth="2"
                    />
                    {/* Water level fill */}
                    <rect
                      x="6"
                      y={144 - (116 * tankLevel) / 100}
                      width="138"
                      height={(116 * tankLevel) / 100}
                      rx="6"
                      fill="rgba(14, 165, 233, 0.42)"
                    />
                    <text x="75" y="22" textAnchor="middle" fill="#e0f2fe" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono">
                      WATER TANK
                    </text>
                    <text x="75" y="88" textAnchor="middle" fill="#7dd3fc" fontSize="14" fontWeight="700" fontFamily="JetBrains Mono">
                      {tankLevel.toFixed(0)}%
                    </text>
                    <text x="75" y="106" textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="JetBrains Mono">
                      Freshwater Reservoir
                    </text>
                  </g>
                )}

                {/* Silicone Water Pipe: Tank -> Pump -> Plant Pot */}
                {placedComponents.waterSystem && placedComponents.pump && (
                  <g>
                    {/* Intake pipe: Tank to Pump */}
                    <path
                      d="M 720 340 L 650 340 L 650 325"
                      fill="none"
                      stroke="#1e3a5f"
                      strokeWidth="10"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 720 340 L 650 340 L 650 325"
                      fill="none"
                      stroke={pumpOn ? '#38bdf8' : '#0ea5e9'}
                      strokeOpacity={pumpOn ? 0.95 : 0.35}
                      strokeWidth="5"
                      className={pumpOn ? 'water-flow-active' : ''}
                    />

                    {/* Delivery pipe: Pump Outlet to Plant Pot */}
                    <path
                      d="M 591 263 L 591 115 L 690 115"
                      fill="none"
                      stroke="#1e3a5f"
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M 591 263 L 591 115 L 690 115"
                      fill="none"
                      stroke={pumpOn ? '#00d8ff' : '#38bdf8'}
                      strokeOpacity={pumpOn ? 1 : 0.3}
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={pumpOn ? 'water-flow-active' : ''}
                    />
                    {pumpOn && (
                      <g>
                        <circle cx="694" cy="126" r="3" fill="#38bdf8" />
                        <circle cx="702" cy="136" r="3" fill="#00d8ff" />
                        <circle cx="690" cy="144" r="2.5" fill="#7dd3fc" />
                      </g>
                    )}
                  </g>
                )}

                {/* Plant & Soil Pot */}
                {placedComponents.plantPot && (
                  <g
                    transform="translate(690, 26)"
                    onClick={() => onSelectComponent('plantPot')}
                    style={{ cursor: 'pointer' }}
                  >
                    {selectedComponentId === 'plantPot' && (
                      <rect
                        x="-8"
                        y="-8"
                        width="196"
                        height="216"
                        rx="12"
                        fill="none"
                        stroke="#22c55e"
                        strokeWidth="2"
                        strokeDasharray="5 3"
                      />
                    )}
                    <rect
                      x="0"
                      y="0"
                      width="180"
                      height="200"
                      rx="12"
                      fill="rgba(8, 15, 30, 0.85)"
                      stroke="rgba(56,189,248,0.22)"
                    />
                    <text x="90" y="18" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono">
                      PLANT &amp; SOIL POT
                    </text>

                    {/* Plant Stem + Leaves (droops when dry) */}
                    <g
                      transform={`translate(90, 128) rotate(${droopAngle})`}
                      style={{ transition: 'transform 0.6s ease' }}
                    >
                      <path d="M 0 0 Q -4 -36 0 -64" stroke="#16a34a" strokeWidth="5" fill="none" strokeLinecap="round" />
                      <ellipse cx="-20" cy="-42" rx="18" ry="9" transform="rotate(-22 -20 -42)" fill={leafFill} />
                      <ellipse cx="20" cy="-48" rx="18" ry="9" transform="rotate(20 20 -48)" fill={leafFill} />
                      <ellipse cx="0" cy="-70" rx="12" ry="18" fill={leafFill} />
                    </g>

                    {/* Pot Body */}
                    <polygon points="35,128 145,128 132,182 48,182" fill="#9a3412" stroke="#c2410c" strokeWidth="2" />
                    {/* Soil Surface */}
                    <ellipse cx="90" cy="128" rx="54" ry="10" fill={soilFill} stroke="#451a03" strokeWidth="1.5" />

                    {/* Status Pill */}
                    <text x="90" y="195" textAnchor="middle" fill={soilCondition.color} fontSize="8.5" fontWeight="700" fontFamily="JetBrains Mono">
                      {soilCondition.key} · {moisture.toFixed(1)}%
                    </text>
                  </g>
                )}

                {/* Jumper Wires (rendered underneath modules or neatly routed) */}
                {isWired && placedComponents.esp32 && (
                  <g fill="none" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                    {/* Sensor VCC -> ESP32 3V3 (Red) */}
                    {placedComponents.soilSensor && (
                      <>
                        <path
                          d="M 324 118 L 324 150 L 245 150 L 245 72 L 42 72"
                          stroke="#ef4444"
                        />
                        {/* Sensor GND -> Breadboard GND -> ESP32 GND */}
                        <path
                          d="M 354 118 L 354 197 L 232 197 L 232 182 L 42 182"
                          stroke="#64748b"
                        />
                        {/* Sensor AO -> ESP32 GPIO 34 (Emerald Green) */}
                        <path
                          d="M 414 118 L 414 158 L 265 158 L 265 116 L 42 116"
                          stroke="#22c55e"
                          className={isRunning ? 'signal-wire-active' : ''}
                        />
                      </>
                    )}

                    {/* Relay Wires */}
                    {placedComponents.relay && (
                      <>
                        {/* Relay VCC -> ESP32 VIN/5V (Orange) */}
                        <path
                          d="M 312 314 L 222 314 L 222 204 L 42 204"
                          stroke="#f97316"
                        />
                        {/* Relay GND -> Breadboard GND */}
                        <path
                          d="M 312 334 L 260 334 L 260 197"
                          stroke="#475569"
                        />
                        {/* Relay IN -> ESP32 GPIO 26 (Cyan) */}
                        <path
                          d="M 312 354 L 205 354 L 205 160 L 42 160"
                          stroke="#00d8ff"
                          className={pumpOn ? 'signal-wire-active' : ''}
                        />
                      </>
                    )}

                    {/* Pump Power Loop via Relay COM & NO */}
                    {placedComponents.relay && placedComponents.pump && (
                      <>
                        {/* External PSU + -> Relay COM (Yellow) */}
                        <path
                          d="M 540 409 L 490 409 L 490 315 L 442 315"
                          stroke="#eab308"
                        />
                        {/* Relay NO -> Pump +VCC (Electric Blue) */}
                        <path
                          d="M 442 340 L 508 340 L 508 353 L 559 353"
                          stroke="#38bdf8"
                          className={pumpOn ? 'signal-wire-active' : ''}
                        />
                        {/* Pump -GND -> External PSU - (Slate) */}
                        <path
                          d="M 643 353 L 660 353 L 660 409"
                          stroke="#475569"
                        />
                      </>
                    )}
                  </g>
                )}

                {/* ESP32 Board */}
                {placedComponents.esp32 && (
                  <ESP32Board
                    x={30}
                    y={40}
                    isSelected={selectedComponentId === 'esp32'}
                    onSelect={onSelectComponent}
                    isRunning={isRunning}
                    wifiConnected={wifiStatus === 'CONNECTED'}
                    gpio26High={pumpOn}
                    rawAdc={sensorMetrics.rawAdc}
                  />
                )}

                {/* Soil Moisture Sensor */}
                {placedComponents.soilSensor && (
                  <SoilMoistureSensor
                    x={300}
                    y={40}
                    isSelected={selectedComponentId === 'soilSensor'}
                    onSelect={onSelectComponent}
                    moisture={moisture}
                    voltage={sensorMetrics.voltage}
                    isRunning={isRunning}
                  />
                )}

                {/* Relay Module */}
                {placedComponents.relay && (
                  <RelayModule
                    x={300}
                    y={260}
                    isSelected={selectedComponentId === 'relay'}
                    onSelect={onSelectComponent}
                    relayActive={pumpOn}
                  />
                )}

                {/* Water Pump */}
                {placedComponents.pump && (
                  <WaterPump
                    x={535}
                    y={265}
                    isSelected={selectedComponentId === 'pump'}
                    onSelect={onSelectComponent}
                    pumpOn={pumpOn}
                  />
                )}
              </svg>
            </div>
          </div>

          {/* Bottom Split: Moisture Control + Selected Component Inspector */}
          <div className="grid-2">
            {/* Interactive Moisture Control */}
            <div className="lab-panel">
              <div className="panel-header">
                <div className="panel-title">
                  <Sliders size={16} color="#10b981" />
                  Live Soil Moisture Simulation Control
                </div>
                <span className={`sim-badge ${soilCondition.key.toLowerCase()}`}>
                  {soilCondition.label}
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: '0.45rem',
                      fontSize: '0.82rem',
                    }}
                  >
                    <span style={{ color: 'var(--text-secondary)' }}>
                      Simulated Soil Moisture Baseline
                    </span>
                    <span className="font-mono" style={{ color: 'var(--cyan)', fontWeight: 700 }}>
                      Baseline: {baselineMoisture}% · Live: {moisture.toFixed(1)}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={baselineMoisture}
                    onChange={(e) => onChangeMoisture(Number(e.target.value))}
                    className="lab-slider"
                    aria-label="Soil Moisture Slider"
                  />
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '0.7rem',
                      color: 'var(--text-muted)',
                      marginTop: '0.35rem',
                    }}
                  >
                    <span>0% (Bone Dry)</span>
                    <span>30% (Start Auto &lt;{lowThreshold}%)</span>
                    <span>60% (Target {targetMoisture}%)</span>
                    <span>100% (Saturated)</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => onChangeMoisture(18)}
                    style={{ borderColor: 'rgba(239,68,68,0.45)', color: '#fca5a5' }}
                  >
                    Simulate Dry (18%)
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => onChangeMoisture(45)}
                    style={{ borderColor: 'rgba(245,158,11,0.45)', color: '#fcd34d' }}
                  >
                    Simulate Moderate (45%)
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => onChangeMoisture(78)}
                    style={{ borderColor: 'rgba(16,185,129,0.45)', color: '#6ee7b7' }}
                  >
                    Simulate Wet (78%)
                  </button>
                </div>

                <div className="grid-3">
                  <div className="stat-box">
                    <div className="stat-label">ESP32 ADC (12-bit)</div>
                    <div className="stat-value" style={{ fontSize: '1.1rem', color: '#00d8ff' }}>
                      {sensorMetrics.rawAdc}
                    </div>
                  </div>
                  <div className="stat-box">
                    <div className="stat-label">Analog Out (AO)</div>
                    <div className="stat-value" style={{ fontSize: '1.1rem', color: '#34d399' }}>
                      {sensorMetrics.voltage.toFixed(2)} V
                    </div>
                  </div>
                  <div className="stat-box">
                    <div className="stat-label">Relay GPIO 26</div>
                    <div
                      className="stat-value"
                      style={{ fontSize: '1.1rem', color: pumpOn ? '#22c55e' : '#94a3b8' }}
                    >
                      {pumpOn ? 'HIGH (ON)' : 'LOW (OFF)'}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Selected Component Inspector */}
            <div className="lab-panel">
              <div className="panel-header">
                <div className="panel-title">
                  <Cpu size={16} color={selectedComp.color} />
                  {selectedComp.name}
                </div>
                <span className="sim-badge cyan">{selectedComp.badge}</span>
              </div>

              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {selectedComp.description}
              </p>

              <div
                style={{
                  marginTop: '0.6rem',
                  padding: '0.55rem 0.7rem',
                  borderRadius: '8px',
                  background: 'rgba(16, 185, 129, 0.08)',
                  border: '1px solid rgba(16, 185, 129, 0.22)',
                  fontSize: '0.78rem',
                  color: '#a7f3d0',
                }}
              >
                <strong>System Purpose:</strong> {selectedComp.purpose}
              </div>

              <div style={{ marginTop: '0.75rem' }}>
                <div
                  style={{
                    fontSize: '0.72rem',
                    textTransform: 'uppercase',
                    color: 'var(--text-muted)',
                    marginBottom: '0.35rem',
                    letterSpacing: '0.06em',
                  }}
                >
                  Pin Configuration
                </div>
                <div className="lab-table-wrap">
                  <table className="lab-table">
                    <thead>
                      <tr>
                        <th>Pin</th>
                        <th>Role</th>
                        <th>Connected To</th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedComp.pins.map((p) => (
                        <tr key={p.pin}>
                          <td className="font-mono" style={{ color: '#00d8ff', fontWeight: 600 }}>
                            {p.pin}
                          </td>
                          <td>{p.role}</td>
                          <td style={{ color: '#e2e8f0' }}>{p.connectedTo}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div
                style={{
                  marginTop: '0.65rem',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.45rem',
                }}
              >
                {Object.entries(selectedComp.technicalSpecs).map(([k, v]) => (
                  <div
                    key={k}
                    style={{
                      fontSize: '0.72rem',
                      padding: '0.28rem 0.55rem',
                      borderRadius: '6px',
                      background: 'rgba(5, 10, 22, 0.8)',
                      border: '1px solid rgba(56, 189, 248, 0.14)',
                    }}
                  >
                    <span style={{ color: 'var(--text-muted)' }}>{k}: </span>
                    <span style={{ color: 'var(--text-primary)' }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
