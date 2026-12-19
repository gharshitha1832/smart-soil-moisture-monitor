import React from 'react';
import { RotateCcw, Save, Settings as SettingsIcon } from 'lucide-react';

export default function SettingsSection({
  simulationJitter,
  onToggleJitter,
  baselineMoisture,
  onChangeMoisture,
  lowThreshold,
  onChangeLowThreshold,
  targetMoisture,
  onChangeTargetMoisture,
  mode,
  onSwitchMode,
  wifiSsid,
  onChangeWifiSsid,
  cloudMode,
  onChangeCloudMode,
  channelIdInput,
  onChangeChannelId,
  writeKeyInput,
  onChangeWriteKey,
  onSaveBackendCloudConfig,
  onResetAllSettings,
}) {
  return (
    <div className="lab-panel" style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
      <div className="panel-header" style={{ marginBottom: 0 }}>
        <div>
          <div className="panel-title">
            <SettingsIcon size={18} color="#00d8ff" />
            Laboratory Simulation &amp; Cloud Settings
          </div>
          <div className="panel-subtitle">
            Configure sensor behavior, irrigation thresholds, Wi-Fi SSID, and backend cloud proxy
          </div>
        </div>
        <button type="button" className="btn btn-stop btn-sm" onClick={onResetAllSettings}>
          <RotateCcw size={13} /> Reset Settings
        </button>
      </div>

      <div className="grid-2">
        {/* Sensor & Irrigation Settings */}
        <div className="stat-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
          <div style={{ fontWeight: 700, fontSize: '0.88rem', color: '#67e8f9' }}>
            Sensor &amp; Irrigation Parameters
          </div>

          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={simulationJitter}
              onChange={(e) => onToggleJitter(e.target.checked)}
            />
            Realistic Sensor Noise Simulation (±1.1% around baseline)
          </label>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.3rem' }}>
              <span>Soil Moisture Baseline</span>
              <span className="font-mono">{baselineMoisture}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={baselineMoisture}
              onChange={(e) => onChangeMoisture(Number(e.target.value))}
              className="lab-slider"
            />
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.3rem' }}>
              <span>Auto-Start Pump Threshold</span>
              <span className="font-mono">&lt; {lowThreshold}%</span>
            </div>
            <input
              type="range"
              min="10"
              max="50"
              value={lowThreshold}
              onChange={(e) => {
                const v = Number(e.target.value);
                onChangeLowThreshold(v);
                if (v >= targetMoisture) onChangeTargetMoisture(Math.min(95, v + 15));
              }}
              className="lab-slider"
            />
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.3rem' }}>
              <span>Target Stop Moisture</span>
              <span className="font-mono">≥ {targetMoisture}%</span>
            </div>
            <input
              type="range"
              min="40"
              max="95"
              value={targetMoisture}
              onChange={(e) => onChangeTargetMoisture(Math.max(lowThreshold + 10, Number(e.target.value)))}
              className="lab-slider"
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', marginBottom: '0.3rem' }}>
              Default Irrigation Mode
            </label>
            <select
              className="lab-select"
              value={mode}
              onChange={(e) => onSwitchMode(e.target.value)}
            >
              <option value="AUTOMATIC">AUTOMATIC MODE</option>
              <option value="MANUAL">MANUAL MODE</option>
            </select>
          </div>
        </div>

        {/* Wi-Fi & Cloud Settings */}
        <div className="stat-box" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div style={{ fontWeight: 700, fontSize: '0.88rem', color: '#34d399' }}>
            Wi-Fi &amp; ThingSpeak Cloud Configuration
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', marginBottom: '0.3rem' }}>
              Simulated Wi-Fi SSID
            </label>
            <input
              type="text"
              className="lab-input"
              value={wifiSsid}
              onChange={(e) => onChangeWifiSsid(e.target.value)}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', marginBottom: '0.3rem' }}>
              Cloud Telemetry Mode
            </label>
            <select
              className="lab-select"
              value={cloudMode}
              onChange={(e) => onChangeCloudMode(e.target.value)}
            >
              <option value="SIMULATION">Simulation Mode (No API key needed)</option>
              <option value="REAL">Real Cloud Mode (ThingSpeak via Backend Proxy)</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', marginBottom: '0.3rem' }}>
              ThingSpeak Channel ID
            </label>
            <input
              type="text"
              className="lab-input"
              value={channelIdInput}
              onChange={(e) => onChangeChannelId(e.target.value)}
              placeholder="e.g. 2489102"
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', marginBottom: '0.3rem' }}>
              ThingSpeak Write API Key (Stored Only on Backend)
            </label>
            <input
              type="password"
              className="lab-input"
              value={writeKeyInput}
              onChange={(e) => onChangeWriteKey(e.target.value)}
              placeholder="Enter ThingSpeak Write API Key"
            />
          </div>

          <button type="button" className="btn btn-cyan" onClick={onSaveBackendCloudConfig}>
            <Save size={14} /> Save Cloud Credentials to Backend
          </button>
        </div>
      </div>
    </div>
  );
}
