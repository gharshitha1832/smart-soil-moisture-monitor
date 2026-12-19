import React from 'react';
import {
  Activity,
  BookOpen,
  Cloud,
  Cpu,
  Droplets,
  FileText,
  GitBranch,
  GraduationCap,
  LineChart,
  Play,
  RotateCcw,
  Settings,
  Sprout,
  Square,
  Terminal,
  Wifi,
} from 'lucide-react';
import { NAV_ITEMS } from '../data/labData';

const ICON_MAP = {
  'virtual-lab': Cpu,
  'circuit-design': GitBranch,
  'soil-monitor': Droplets,
  'plant-health': Sprout,
  'irrigation-control': Activity,
  'cloud-dashboard': Cloud,
  'live-graphs': LineChart,
  'serial-monitor': Terminal,
  'experiment-guide': BookOpen,
  learn: GraduationCap,
  report: FileText,
  settings: Settings,
};

export function TopToolbar({
  isRunning,
  onStart,
  onStop,
  onReset,
  moisture,
  soilCondition,
  pumpOn,
  wifiStatus,
  cloudMode,
  activeSection,
  onSelectSection,
}) {
  return (
    <>
      <header className="top-navbar">
        <div className="brand-block">
          <div className="brand-logo">
            <Cpu size={20} />
          </div>
          <div>
            <div className="brand-title">SmartAgro IoT Virtual Lab</div>
            <div className="brand-subtitle">
              <span>ESP32 Soil Moisture &amp; Automatic Irrigation Simulator</span>
              <span className={`sim-badge ${isRunning ? 'running' : 'stopped'}`}>
                <span className={`led-dot ${isRunning ? 'led-green led-pulse' : 'led-off'}`} />
                {isRunning ? 'SIMULATION LIVE' : 'STANDBY'}
              </span>
            </div>
          </div>
        </div>

        <div className="toolbar-actions">
          <span className={`sim-badge ${soilCondition.key.toLowerCase()}`}>
            <Droplets size={12} />
            {moisture.toFixed(1)}% · {soilCondition.key}
          </span>

          <span className={`sim-badge ${pumpOn ? 'cyan' : 'stopped'}`}>
            <span className={`led-dot ${pumpOn ? 'led-cyan led-pulse' : 'led-off'}`} />
            PUMP: {pumpOn ? 'ON (DEMO)' : 'OFF'}
          </span>

          <span className={`sim-badge ${wifiStatus === 'CONNECTED' ? 'running' : 'stopped'}`}>
            <Wifi size={12} />
            {wifiStatus === 'CONNECTED' ? 'Wi-Fi ON' : wifiStatus}
          </span>

          <span className="sim-badge cyan">
            <Cloud size={12} />
            {cloudMode === 'REAL' ? 'ThingSpeak Live' : 'Cloud Sim'}
          </span>

          <button
            type="button"
            className="btn btn-start"
            onClick={onStart}
            disabled={isRunning}
            title="Initialize ESP32, sensor readings, irrigation loop & cloud telemetry"
          >
            <Play size={14} />
            Start Experiment
          </button>

          <button
            type="button"
            className="btn btn-stop"
            onClick={onStop}
            disabled={!isRunning}
            title="Pause timers, sensor polling, and automatic pump"
          >
            <Square size={14} />
            Stop
          </button>

          <button
            type="button"
            className="btn"
            onClick={onReset}
            title="Reset all simulation values, graphs, logs, and pump state"
          >
            <RotateCcw size={14} />
            Reset
          </button>
        </div>
      </header>

      <div className="mobile-nav-select">
        <select
          className="lab-select"
          value={activeSection}
          onChange={(e) => onSelectSection(e.target.value)}
          aria-label="Navigate Lab Section"
        >
          {NAV_ITEMS.map((item) => (
            <option key={item.id} value={item.id}>
              {item.category}: {item.label}
            </option>
          ))}
        </select>
      </div>
    </>
  );
}

export function SideNavigation({ activeSection, onSelectSection, completedStepsCount, totalSteps }) {
  const categories = ['Workspace', 'Telemetry', 'Control', 'Cloud', 'Debug', 'Academics', 'System'];

  return (
    <aside className="nav-rail" aria-label="Laboratory Navigation">
      <div
        style={{
          padding: '0.55rem 0.7rem',
          marginBottom: '0.35rem',
          borderRadius: '10px',
          background: 'rgba(0, 216, 255, 0.07)',
          border: '1px solid rgba(0, 216, 255, 0.18)',
        }}
      >
        <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
          Lab Progress
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '0.2rem',
            fontSize: '0.78rem',
            fontWeight: 600,
          }}
        >
          <span>{completedStepsCount}/{totalSteps} Steps</span>
          <span style={{ color: 'var(--cyan)' }}>
            {Math.round((completedStepsCount / totalSteps) * 100)}%
          </span>
        </div>
        <div
          style={{
            marginTop: '0.35rem',
            height: '5px',
            borderRadius: '999px',
            background: 'rgba(255,255,255,0.08)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${(completedStepsCount / totalSteps) * 100}%`,
              background: 'linear-gradient(90deg, #00d8ff, #10b981)',
              transition: 'width 0.3s ease',
            }}
          />
        </div>
      </div>

      {categories.map((cat) => {
        const items = NAV_ITEMS.filter((i) => i.category === cat);
        if (!items.length) return null;
        return (
          <div key={cat}>
            <div className="nav-section-label">{cat}</div>
            {items.map((item) => {
              const Icon = ICON_MAP[item.id] || Cpu;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`nav-item ${activeSection === item.id ? 'active' : ''}`}
                  onClick={() => onSelectSection(item.id)}
                >
                  <Icon size={16} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        );
      })}
    </aside>
  );
}
