import React, { useEffect, useRef, useState } from 'react';
import { Cpu, Download, Terminal, Trash2 } from 'lucide-react';

export default function SerialMonitor({ logs, onClearLogs, baudRate = 115200, isRunning }) {
  const [autoScroll, setAutoScroll] = useState(true);
  const [filter, setFilter] = useState('ALL');
  const endRef = useRef(null);

  useEffect(() => {
    if (autoScroll && endRef.current) {
      endRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs, autoScroll]);

  const filteredLogs = filter === 'ALL' ? logs : logs.filter((l) => l.level === filter);

  const exportLogs = () => {
    const text = logs
      .map((l) => `[${l.timestamp}] [${l.level}] [SIM-ESP32] ${l.message}`)
      .join('\n');
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `esp32-serial-log-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const levelClass = (level) => {
    switch (level) {
      case 'SUCCESS':
        return 'serial-success';
      case 'WARN':
        return 'serial-warn';
      case 'ERROR':
        return 'serial-error';
      case 'CLOUD':
        return 'serial-cloud';
      default:
        return 'serial-info';
    }
  };

  return (
    <div className="lab-panel" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
      <div className="panel-header" style={{ marginBottom: 0 }}>
        <div>
          <div className="panel-title">
            <Terminal size={18} color="#00d8ff" />
            ESP32 Serial Monitor (Simulated Hardware Console)
          </div>
          <div className="panel-subtitle">
            UART0 @ {baudRate} baud · Simulated ESP32 firmware telemetry stream
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
          <span className={`sim-badge ${isRunning ? 'running' : 'stopped'}`}>
            <Cpu size={12} /> {isRunning ? 'STREAMING' : 'PAUSED'}
          </span>

          <select
            className="lab-select"
            style={{ width: 'auto', padding: '0.32rem 0.6rem', fontSize: '0.76rem' }}
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            aria-label="Filter serial logs"
          >
            <option value="ALL">All Messages</option>
            <option value="INFO">INFO</option>
            <option value="SUCCESS">SUCCESS</option>
            <option value="WARN">WARNINGS</option>
            <option value="CLOUD">CLOUD</option>
            <option value="ERROR">ERRORS</option>
          </select>

          <label style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem', cursor: 'pointer' }}>
            <input
              type="checkbox"
              checked={autoScroll}
              onChange={(e) => setAutoScroll(e.target.checked)}
            />
            Autoscroll
          </label>

          <button type="button" className="btn btn-sm" onClick={exportLogs}>
            <Download size={13} /> Save Log
          </button>

          <button type="button" className="btn btn-stop btn-sm" onClick={onClearLogs}>
            <Trash2 size={13} /> Clear Logs
          </button>
        </div>
      </div>

      <div className="serial-terminal" role="log" aria-live="polite">
        {filteredLogs.length === 0 ? (
          <div style={{ color: '#64748b' }}>
            // Serial Monitor ready (COM3 - Simulated ESP32 DevKit V1). Click &quot;Start Experiment&quot; to stream output...
          </div>
        ) : (
          filteredLogs.map((entry) => (
            <div key={entry.id} className={`serial-line ${levelClass(entry.level)}`}>
              <span className="serial-ts">[{entry.timestamp}]</span>
              <span className="serial-tag">[{entry.level}]</span>
              <span>[SIM-ESP32] {entry.message}</span>
            </div>
          ))
        )}
        <div ref={endRef} />
      </div>
    </div>
  );
}
