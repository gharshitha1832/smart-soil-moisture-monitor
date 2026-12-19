import React from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { LineChart as LineChartIcon, Trash2 } from 'lucide-react';

export default function LiveGraphs({
  history,
  stats,
  irrigationCycles,
  events,
  onClearGraphData,
}) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      {/* Analytics Summary */}
      <div className="grid-4" style={{ gridTemplateColumns: 'repeat(5, minmax(0, 1fr))' }}>
        <div className="stat-box">
          <div className="stat-label">Latest Moisture</div>
          <div className="stat-value" style={{ color: '#00d8ff' }}>
            {stats.latest.toFixed(1)}%
          </div>
        </div>
        <div className="stat-box">
          <div className="stat-label">Minimum</div>
          <div className="stat-value" style={{ color: '#f87171' }}>
            {stats.min.toFixed(1)}%
          </div>
        </div>
        <div className="stat-box">
          <div className="stat-label">Maximum</div>
          <div className="stat-value" style={{ color: '#34d399' }}>
            {stats.max.toFixed(1)}%
          </div>
        </div>
        <div className="stat-box">
          <div className="stat-label">Average</div>
          <div className="stat-value" style={{ color: '#fbbf24' }}>
            {stats.avg.toFixed(1)}%
          </div>
        </div>
        <div className="stat-box">
          <div className="stat-label">Irrigation Cycles</div>
          <div className="stat-value" style={{ color: '#38bdf8' }}>
            {irrigationCycles}
          </div>
        </div>
      </div>

      {/* Header + Clear Button */}
      <div className="lab-panel">
        <div className="panel-header">
          <div>
            <div className="panel-title">
              <LineChartIcon size={18} color="#00d8ff" />
              Graph 1: Live Soil Moisture vs. Time
            </div>
            <div className="panel-subtitle">
              Real-time periodic ESP32 telemetry stream ({history.length} samples plotted)
            </div>
          </div>
          <button type="button" className="btn btn-stop btn-sm" onClick={onClearGraphData}>
            <Trash2 size={13} />
            Clear Graph Data
          </button>
        </div>

        <div style={{ width: '100%', height: 270 }}>
          <ResponsiveContainer>
            <AreaChart data={history} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
              <defs>
                <linearGradient id="moistureGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.55} />
                  <stop offset="95%" stopColor="#00d8ff" stopOpacity={0.04} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(56,189,248,0.12)" />
              <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 11 }} />
              <YAxis domain={[0, 100]} stroke="#64748b" tick={{ fontSize: 11 }} unit="%" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#071124',
                  border: '1px solid rgba(0,216,255,0.4)',
                  borderRadius: '8px',
                  fontSize: '12px',
                }}
              />
              <Area
                type="monotone"
                dataKey="moisture"
                name="Soil Moisture (%)"
                stroke="#10b981"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#moistureGrad)"
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Graph 2 + Graph 3 */}
      <div className="grid-2">
        <div className="lab-panel">
          <div className="panel-header">
            <div>
              <div className="panel-title">Graph 2: Water Pump Status vs. Time</div>
              <div className="panel-subtitle">Binary relay actuation state (1 = ON, 0 = OFF)</div>
            </div>
          </div>

          <div style={{ width: '100%', height: 220 }}>
            <ResponsiveContainer>
              <BarChart data={history} margin={{ top: 10, right: 10, left: -18, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(56,189,248,0.12)" />
                <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 10 }} />
                <YAxis domain={[0, 1]} ticks={[0, 1]} stroke="#64748b" tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#071124',
                    border: '1px solid rgba(0,216,255,0.4)',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="pumpStatus" name="Pump Active (1=ON)" fill="#00d8ff" radius={[4, 4, 0, 0]} isAnimationActive={false} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lab-panel">
          <div className="panel-header">
            <div>
              <div className="panel-title">Graph 3: Recent Irrigation Event Timeline</div>
              <div className="panel-subtitle">Moisture level at each pump transition</div>
            </div>
          </div>

          {events.length === 0 ? (
            <div style={{ padding: '3rem 1rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.82rem' }}>
              Start an irrigation cycle to populate event history.
            </div>
          ) : (
            <div className="lab-table-wrap" style={{ maxHeight: '220px', overflowY: 'auto' }}>
              <table className="lab-table">
                <thead>
                  <tr>
                    <th>Time</th>
                    <th>Event</th>
                    <th>Mode</th>
                    <th>Moisture</th>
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
                      <td>{ev.mode}</td>
                      <td className="font-mono">{ev.moisture}%</td>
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
