import React, { useState } from 'react';
import {
  CheckCircle2,
  Cloud,
  CloudOff,
  Lock,
  Send,
  Shield,
  Wifi,
  WifiOff,
} from 'lucide-react';

export default function CloudDashboard({
  wifiSsid,
  onChangeWifiSsid,
  wifiStatus,
  wifiSignal,
  onConnectWifi,
  onDisconnectWifi,
  cloudMode,
  onChangeCloudMode,
  cloudStatus,
  cloudStats,
  uploadHistory,
  onManualUpload,
  channelIdInput,
  onChangeChannelId,
  writeKeyInput,
  onChangeWriteKey,
  onSaveBackendCloudConfig,
  backendConfiguredInfo,
}) {
  const [savingConfig, setSavingConfig] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    setSavingConfig(true);
    try {
      await onSaveBackendCloudConfig();
    } finally {
      setSavingConfig(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Cloud KPI Strip */}
      <div className="grid-4">
        <div className="stat-box">
          <div className="stat-label">Cloud Status</div>
          <div
            className="stat-value"
            style={{
              fontSize: '1.05rem',
              color: cloudStatus === 'CONNECTED' ? '#34d399' : '#f59e0b',
            }}
          >
            {cloudStatus}
          </div>
          <div className="stat-meta">
            {cloudMode === 'REAL' ? 'Real ThingSpeak Proxy' : 'Simulated Cloud Channel'}
          </div>
        </div>

        <div className="stat-box">
          <div className="stat-label">ThingSpeak Channel ID</div>
          <div className="stat-value" style={{ fontSize: '1.15rem', color: '#00d8ff' }}>
            {channelIdInput || 'SIM-248910'}
          </div>
          <div className="stat-meta">Field 1: Moisture · Field 2: Pump</div>
        </div>

        <div className="stat-box">
          <div className="stat-label">Successful Uploads</div>
          <div className="stat-value" style={{ color: '#22c55e' }}>
            {cloudStats.successCount}
          </div>
          <div className="stat-meta">Last Upload: {cloudStats.lastUploadTime || 'None yet'}</div>
        </div>

        <div className="stat-box">
          <div className="stat-label">Failed Uploads</div>
          <div
            className="stat-value"
            style={{ color: cloudStats.failCount > 0 ? '#ef4444' : '#94a3b8' }}
          >
            {cloudStats.failCount}
          </div>
          <div className="stat-meta">{cloudStats.lastError || '0 network errors'}</div>
        </div>
      </div>

      <div className="grid-2">
        {/* Wi-Fi Connectivity Panel */}
        <div className="lab-panel" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div className="panel-header" style={{ marginBottom: 0 }}>
            <div>
              <div className="panel-title">
                {wifiStatus === 'CONNECTED' ? (
                  <Wifi size={17} color="#22c55e" />
                ) : (
                  <WifiOff size={17} color="#f59e0b" />
                )}
                ESP32 Wi-Fi Connectivity Panel
              </div>
              <div className="panel-subtitle">
                2.4 GHz IEEE 802.11 b/g/n Simulated Network Interface
              </div>
            </div>
            <span
              className={`sim-badge ${
                wifiStatus === 'CONNECTED'
                  ? 'running'
                  : wifiStatus === 'CONNECTING'
                  ? 'moderate'
                  : 'stopped'
              }`}
            >
              {wifiStatus}
            </span>
          </div>

          <div>
            <label
              htmlFor="wifi-ssid-input"
              style={{ display: 'block', fontSize: '0.78rem', color: 'var(--text-secondary)', marginBottom: '0.35rem' }}
            >
              Simulated Wi-Fi Network SSID
            </label>
            <input
              id="wifi-ssid-input"
              type="text"
              className="lab-input"
              value={wifiSsid}
              onChange={(e) => onChangeWifiSsid(e.target.value)}
              placeholder="e.g. SmartAgro-Lab-WiFi"
            />
          </div>

          <div className="grid-2">
            <div className="stat-box">
              <div className="stat-label">Signal Strength (RSSI)</div>
              <div className="stat-value" style={{ fontSize: '1.05rem', color: '#00d8ff' }}>
                {wifiStatus === 'CONNECTED' ? `${wifiSignal} dBm` : 'N/A'}
              </div>
              <div className="stat-meta">
                {wifiStatus === 'CONNECTED' ? 'Excellent Link Quality' : 'Radio Idle'}
              </div>
            </div>
            <div className="stat-box">
              <div className="stat-label">Security Policy</div>
              <div className="stat-value" style={{ fontSize: '1rem', color: '#34d399' }}>
                WPA2-PSK
              </div>
              <div className="stat-meta">Credentials hidden from logs</div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.6rem' }}>
            <button
              type="button"
              className="btn btn-start"
              style={{ flex: 1 }}
              onClick={onConnectWifi}
              disabled={wifiStatus === 'CONNECTED' || wifiStatus === 'CONNECTING'}
            >
              <Wifi size={14} />
              {wifiStatus === 'CONNECTING' ? 'Connecting...' : 'Connect Wi-Fi'}
            </button>
            <button
              type="button"
              className="btn btn-stop"
              style={{ flex: 1 }}
              onClick={onDisconnectWifi}
              disabled={wifiStatus === 'DISCONNECTED'}
            >
              <WifiOff size={14} />
              Disconnect
            </button>
          </div>
        </div>

        {/* ThingSpeak Cloud Configuration */}
        <div className="lab-panel" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div className="panel-header" style={{ marginBottom: 0 }}>
            <div>
              <div className="panel-title">
                <Cloud size={17} color="#00d8ff" />
                ThingSpeak Cloud Platform Integration
              </div>
              <div className="panel-subtitle">
                Default Simulation Mode works offline · Optional Real Proxy Mode
              </div>
            </div>
            <span className="sim-badge cyan">
              {cloudMode === 'REAL' ? 'REAL CLOUD' : 'SIMULATION'}
            </span>
          </div>

          <div style={{ display: 'flex', gap: '0.6rem' }}>
            <button
              type="button"
              className={`btn ${cloudMode === 'SIMULATION' ? 'btn-cyan' : ''}`}
              style={{ flex: 1 }}
              onClick={() => onChangeCloudMode('SIMULATION')}
            >
              <Cloud size={14} />
              Simulation Mode (Default)
            </button>
            <button
              type="button"
              className={`btn ${cloudMode === 'REAL' ? 'btn-cyan' : ''}`}
              style={{ flex: 1 }}
              onClick={() => onChangeCloudMode('REAL')}
            >
              <Shield size={14} />
              Real ThingSpeak Mode
            </button>
          </div>

          {cloudMode === 'REAL' ? (
            <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.76rem', color: 'var(--text-secondary)', marginBottom: '0.28rem' }}>
                  ThingSpeak Channel ID
                </label>
                <input
                  type="text"
                  className="lab-input"
                  value={channelIdInput}
                  onChange={(e) => onChangeChannelId(e.target.value)}
                  placeholder="Enter your ThingSpeak Channel ID"
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.76rem', color: 'var(--text-secondary)', marginBottom: '0.28rem' }}>
                  ThingSpeak Write API Key (Sent to Backend Proxy Only)
                </label>
                <input
                  type="password"
                  className="lab-input"
                  value={writeKeyInput}
                  onChange={(e) => onChangeWriteKey(e.target.value)}
                  placeholder={
                    backendConfiguredInfo?.hasWriteApiKey
                      ? `Saved on backend (${backendConfiguredInfo.maskedWriteApiKey})`
                      : 'Enter Write API Key'
                  }
                />
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <button type="submit" className="btn btn-cyan" disabled={savingConfig}>
                  <Lock size={14} />
                  {savingConfig ? 'Saving...' : 'Save Credentials to Backend'}
                </button>
                {backendConfiguredInfo?.hasWriteApiKey && (
                  <span className="sim-badge running">
                    <CheckCircle2 size={12} /> Key Stored on Backend
                  </span>
                )}
              </div>
            </form>
          ) : (
            <div
              style={{
                padding: '0.75rem',
                borderRadius: '10px',
                background: 'rgba(16, 185, 129, 0.08)',
                border: '1px solid rgba(16, 185, 129, 0.22)',
                fontSize: '0.79rem',
                color: '#a7f3d0',
                lineHeight: 1.5,
              }}
            >
              <strong>Simulation Mode Active:</strong> Sensor telemetry (`Field 1: Soil Moisture`,
              `Field 2: Pump Status`, `Field 3: Raw ADC`) is routed through our virtual ThingSpeak
              channel simulator without requiring external API keys.
            </div>
          )}

          <button type="button" className="btn btn-start" onClick={onManualUpload}>
            <Send size={14} />
            Upload Telemetry Packet Now
          </button>
        </div>
      </div>

      {/* Upload History Table */}
      <div className="lab-panel">
        <div className="panel-header">
          <div className="panel-title">
            <Cloud size={17} color="#38bdf8" />
            ThingSpeak Channel Upload History
          </div>
          <span className="sim-badge stopped">{uploadHistory.length} Packets</span>
        </div>

        {uploadHistory.length === 0 ? (
          <div style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.84rem' }}>
            {wifiStatus !== 'CONNECTED' ? (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <CloudOff size={15} /> Connect Wi-Fi and start the experiment (or click Upload Now) to transmit packets.
              </span>
            ) : (
              'Waiting for first telemetry upload...'
            )}
          </div>
        ) : (
          <div className="lab-table-wrap" style={{ maxHeight: '320px', overflowY: 'auto' }}>
            <table className="lab-table">
              <thead>
                <tr>
                  <th>Timestamp</th>
                  <th>Source Type</th>
                  <th>Field 1 (Moisture)</th>
                  <th>Field 2 (Pump)</th>
                  <th>Field 3 (ADC)</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {uploadHistory.map((item) => (
                  <tr key={item.id}>
                    <td className="font-mono">{item.timestamp}</td>
                    <td>
                      <span className={`sim-badge ${item.mode === 'REAL' ? 'cyan' : 'stopped'}`}>
                        {item.mode === 'REAL' ? 'REAL CLOUD' : 'SIMULATED'}
                      </span>
                    </td>
                    <td className="font-mono">{item.moisture}%</td>
                    <td className="font-mono">{item.pumpStatus ? '1 (ON)' : '0 (OFF)'}</td>
                    <td className="font-mono">{item.rawAdc}</td>
                    <td>
                      <span className={`sim-badge ${item.ok ? 'running' : 'dry'}`}>
                        {item.ok ? `OK ${item.entryId ? `#${item.entryId}` : ''}` : item.error || 'FAILED'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
