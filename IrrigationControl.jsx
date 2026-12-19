import React from 'react';
import {
  Activity,
  AlertCircle,
  Droplets,
  Gauge,
  Play,
  Power,
  RefreshCw,
  Square,
} from 'lucide-react';

export default function IrrigationControl({
  mode,
  onSwitchMode,
  lowThreshold,
  onChangeLowThreshold,
  targetMoisture,
  onChangeTargetMoisture,
  pumpOn,
  onStartManualPump,
  onStopManualPump,
  moisture,
  soilCondition,
  tankLevel,
  onRefillTank,
  irrigationCycles,
  events,
  isRunning,
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Top Status Cards */}
      <div className="grid-4">
        <div className="stat-box">
          <div className="stat-label">Operating Mode</div>
          <div className="stat-value" style={{ fontSize: '1.1rem', color: '#00d8ff' }}>
            {mode}
          </div>
          <div className="stat-meta">
            {mode === 'AUTOMATIC' ? 'Threshold-controlled loop' : 'Direct operator control'}
          </div>
        </div>

        <div className="stat-box">
          <div className="stat-label">Simulated Pump State</div>
          <div className="stat-value" style={{ color: pumpOn ? '#22c55e' : '#94a3b8' }}>
            {pumpOn ? 'RUNNING' : 'STOPPED'}
          </div>
          <div className="stat-meta">Simulated in Demo Mode (Relay GPIO 26)</div>
        </div>

        <div className="stat-box">
          <div className="stat-label">Water Reservoir Level</div>
          <div className="stat-value" style={{ color: '#38bdf8' }}>
            {tankLevel.toFixed(0)}%
          </div>
          <div className="stat-meta">1000 mL Simulated Tank</div>
        </div>

        <div className="stat-box">
          <div className="stat-label">Irrigation Cycles</div>
          <div className="stat-value" style={{ color: '#34d399' }}>
            {irrigationCycles}
          </div>
          <div className="stat-meta">Total pump activations</div>
        </div>
      </div>

      <div className="grid-2">
        {/* Control Panel */}
        <div className="lab-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="panel-header" style={{ marginBottom: 0 }}>
            <div>
              <div className="panel-title">
                <Activity size={17} color="#00d8ff" />
                Automatic &amp; Manual Irrigation Controller
              </div>
              <div className="panel-subtitle">
                Mode mutex prevents automatic and manual states from conflicting
              </div>
            </div>
            <span className="sim-badge cyan">DEMO MODE PUMP</span>
          </div>

          {/* Mode Selector */}
          <div style={{ display: 'flex', gap: '0.6rem' }}>
            <button
              type="button"
              className={`btn ${mode === 'AUTOMATIC' ? 'btn-cyan' : ''}`}
              style={{ flex: 1 }}
              onClick={() => onSwitchMode('AUTOMATIC')}
            >
              <Power size={15} />
              AUTOMATIC MODE
            </button>
            <button
              type="button"
              className={`btn ${mode === 'MANUAL' ? 'btn-cyan' : ''}`}
              style={{ flex: 1 }}
              onClick={() => onSwitchMode('MANUAL')}
            >
              <Gauge size={15} />
              MANUAL MODE
            </button>
          </div>

          {mode === 'AUTOMATIC' ? (
            <div
              style={{
                padding: '0.9rem',
                borderRadius: '10px',
                background: 'rgba(16, 185, 129, 0.07)',
                border: '1px solid rgba(16, 185, 129, 0.25)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.85rem',
              }}
            >
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#6ee7b7' }}>
                Automatic Hysteresis Thresholds
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.35rem' }}>
                  <span>Start Pump Below Threshold</span>
                  <span className="font-mono" style={{ color: '#f87171', fontWeight: 700 }}>
                    &lt; {lowThreshold}%
                  </span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="50"
                  value={lowThreshold}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    onChangeLowThreshold(val);
                    if (val >= targetMoisture) {
                      onChangeTargetMoisture(Math.min(95, val + 15));
                    }
                  }}
                  className="lab-slider"
                />
              </div>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.35rem' }}>
                  <span>Stop Pump at Target Moisture</span>
                  <span className="font-mono" style={{ color: '#34d399', fontWeight: 700 }}>
                    ≥ {targetMoisture}%
                  </span>
                </div>
                <input
                  type="range"
                  min="40"
                  max="95"
                  value={targetMoisture}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    onChangeTargetMoisture(Math.max(lowThreshold + 10, val));
                  }}
                  className="lab-slider"
                />
              </div>

              <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                {!isRunning ? (
                  <span style={{ color: '#fbbf24', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    <AlertCircle size={14} /> Click <strong>Start Experiment</strong> above so the automatic loop monitors moisture continuously.
                  </span>
                ) : (
                  <span>
                    Active Rule: Pump turns ON below <strong>{lowThreshold}%</strong> and shuts OFF at <strong>{targetMoisture}%</strong>.
                  </span>
                )}
              </div>
            </div>
          ) : (
            <div
              style={{
                padding: '0.9rem',
                borderRadius: '10px',
                background: 'rgba(0, 216, 255, 0.07)',
                border: '1px solid rgba(0, 216, 255, 0.25)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.85rem',
              }}
            >
              <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#67e8f9' }}>
                Manual Pump Override (Simulated Demo Mode)
              </div>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                Automatic threshold logic is paused while in Manual Mode. Use the buttons below to
                manually energize or de-energize the simulated relay and DC pump.
              </p>
              <div style={{ display: 'flex', gap: '0.65rem' }}>
                <button
                  type="button"
                  className="btn btn-start"
                  style={{ flex: 1 }}
                  onClick={onStartManualPump}
                  disabled={pumpOn}
                >
                  <Play size={14} />
                  START PUMP
                </button>
                <button
                  type="button"
                  className="btn btn-stop"
                  style={{ flex: 1 }}
                  onClick={onStopManualPump}
                  disabled={!pumpOn}
                >
                  <Square size={14} />
                  STOP PUMP
                </button>
              </div>
            </div>
          )}

          {/* Water Tank & Flow Visual */}
          <div
            style={{
              padding: '0.85rem',
              borderRadius: '10px',
              background: 'rgba(5, 10, 22, 0.85)',
              border: '1px solid rgba(56, 189, 248, 0.16)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>
                Hydraulic Pipeline &amp; Tank Visualization
              </span>
              <button type="button" className="btn btn-sm" onClick={onRefillTank}>
                <RefreshCw size={12} /> Refill Tank
              </button>
            </div>

            <svg viewBox="0 0 460 130" width="100%" style={{ display: 'block' }}>
              {/* Tank */}
              <rect x="14" y="16" width="90" height="96" rx="8" fill="#071326" stroke="#38bdf8" strokeWidth="2" />
              <rect
                x="18"
                y={108 - (80 * tankLevel) / 100}
                width="82"
                height={(80 * tankLevel) / 100}
                rx="4"
                fill="rgba(14,165,233,0.5)"
              />
              <text x="59" y="68" textAnchor="middle" fill="#e0f2fe" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">
                {tankLevel.toFixed(0)}%
              </text>

              {/* Pipe Tank -> Pump -> Pot */}
              <path d="M 104 75 L 185 75" stroke="#1e3a5f" strokeWidth="10" />
              <path
                d="M 104 75 L 185 75"
                stroke={pumpOn ? '#00d8ff' : '#38bdf8'}
                strokeOpacity={pumpOn ? 1 : 0.3}
                strokeWidth="5"
                className={pumpOn ? 'water-flow-active' : ''}
              />

              {/* Pump */}
              <rect x="185" y="42" width="84" height="62" rx="10" fill="#0f172a" stroke={pumpOn ? '#22c55e' : '#475569'} strokeWidth="2" />
              <text x="227" y="69" textAnchor="middle" fill="#f8fafc" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono">
                PUMP
              </text>
              <text x="227" y="85" textAnchor="middle" fill={pumpOn ? '#34d399' : '#94a3b8'} fontSize="8.5" fontFamily="JetBrains Mono">
                {pumpOn ? 'FLOWING' : 'OFF'}
              </text>

              {/* Pipe Pump -> Pot */}
              <path d="M 269 75 L 355 75" stroke="#1e3a5f" strokeWidth="10" />
              <path
                d="M 269 75 L 355 75"
                stroke={pumpOn ? '#00d8ff' : '#38bdf8'}
                strokeOpacity={pumpOn ? 1 : 0.3}
                strokeWidth="5"
                className={pumpOn ? 'water-flow-active' : ''}
              />

              {/* Pot Target */}
              <rect x="355" y="34" width="90" height="78" rx="8" fill="#1a120b" stroke={soilCondition.color} strokeWidth="2" />
              <text x="400" y="66" textAnchor="middle" fill="#f8fafc" fontSize="9.5" fontWeight="700" fontFamily="JetBrains Mono">
                SOIL POT
              </text>
              <text x="400" y="86" textAnchor="middle" fill={soilCondition.color} fontSize="11" fontWeight="700" fontFamily="JetBrains Mono">
                {moisture.toFixed(1)}%
              </text>
            </svg>
          </div>
        </div>

        {/* Irrigation Event Log */}
        <div className="lab-panel">
          <div className="panel-header">
            <div className="panel-title">
              <Droplets size={17} color="#10b981" />
              Irrigation Actuation History
            </div>
            <span className="sim-badge stopped">{events.length} Events</span>
          </div>

          {events.length === 0 ? (
            <div
              style={{
                padding: '2rem 1rem',
                textAlign: 'center',
                color: 'var(--text-muted)',
                fontSize: '0.84rem',
              }}
            >
              No pump events recorded yet. Lower moisture below {lowThreshold}% in Automatic Mode or
              switch to Manual Mode to test pump actuation.
            </div>
          ) : (
            <div className="lab-table-wrap" style={{ maxHeight: '380px', overflowY: 'auto' }}>
              <table className="lab-table">
                <thead>
                  <tr>
                    <th>Time</th>
                    <th>Action</th>
                    <th>Mode</th>
                    <th>Moisture</th>
                    <th>Trigger Reason</th>
                  </tr>
                </thead>
                <tbody>
                  {events.map((ev) => (
                    <tr key={ev.id}>
                      <td className="font-mono">{ev.timestamp}</td>
                      <td>
                        <span className={`sim-badge ${ev.action === 'STARTED' ? 'running' : 'stopped'}`}>
                          {ev.action}
                        </span>
                      </td>
                      <td className="font-mono">{ev.mode}</td>
                      <td className="font-mono">{ev.moisture}%</td>
                      <td>{ev.reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
