import React from 'react';
import { AlertTriangle, CheckCircle2, Droplets, Sprout } from 'lucide-react';

export default function PlantHealth({
  moisture,
  soilCondition,
  pumpOn,
  onChangeMoisture,
}) {
  const isDry = soilCondition.key === 'DRY';
  const isModerate = soilCondition.key === 'MODERATE';

  const stemTilt = isDry ? 26 : isModerate ? 8 : 0;
  const leafColor = isDry ? '#ca8a04' : isModerate ? '#22c55e' : '#10b981';
  const leafHighlight = isDry ? '#eab308' : isModerate ? '#4ade80' : '#34d399';
  const soilColor = isDry ? '#78482c' : isModerate ? '#513320' : '#2b1a10';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="grid-2">
        {/* Main Plant Pot Stage */}
        <div className="lab-panel">
          <div className="panel-header">
            <div className="panel-title">
              <Sprout size={18} color={soilCondition.color} />
              Botanical Plant Health &amp; Soil Pot Monitor
            </div>
            <span className={`sim-badge ${soilCondition.key.toLowerCase()}`}>
              {soilCondition.plantState}
            </span>
          </div>

          <div
            style={{
              background: 'radial-gradient(circle at top, rgba(16,185,129,0.08), #040814)',
              borderRadius: '14px',
              border: '1px solid rgba(56, 189, 248, 0.16)',
              padding: '1rem',
            }}
          >
            <svg viewBox="0 0 400 320" width="100%" style={{ display: 'block', maxHeight: '340px' }}>
              {/* Irrigation Drip Nozzle when Pump ON */}
              <path d="M 35 45 L 155 45 L 155 82" fill="none" stroke="#334155" strokeWidth="8" strokeLinecap="round" />
              <path
                d="M 35 45 L 155 45 L 155 82"
                fill="none"
                stroke={pumpOn ? '#00d8ff' : '#1e293b'}
                strokeWidth="4"
                className={pumpOn ? 'water-flow-active' : ''}
              />
              {pumpOn && (
                <g fill="#38bdf8">
                  <circle cx="155" cy="100" r="4" />
                  <circle cx="150" cy="122" r="3.5" />
                  <circle cx="160" cy="144" r="3.5" />
                  <circle cx="155" cy="166" r="4" />
                </g>
              )}

              {/* Plant Stem & Leaves */}
              <g
                transform={`translate(200, 195) rotate(${stemTilt})`}
                style={{ transition: 'transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)' }}
              >
                {/* Main Stem */}
                <path
                  d="M 0 0 Q -6 -60 0 -118"
                  stroke={isDry ? '#854d0e' : '#15803d'}
                  strokeWidth="8"
                  strokeLinecap="round"
                  fill="none"
                />

                {/* Left Branch & Leaf */}
                <path d="M -2 -55 Q -32 -65 -52 -52" stroke="#16a34a" strokeWidth="4" fill="none" />
                <ellipse
                  cx="-56"
                  cy="-50"
                  rx="30"
                  ry="14"
                  transform={`rotate(${isDry ? -35 : -14} -56 -50)`}
                  fill={leafColor}
                  stroke={leafHighlight}
                  strokeWidth="1.5"
                  style={{ transition: 'all 0.6s ease' }}
                />

                {/* Right Branch & Leaf */}
                <path d="M 1 -75 Q 36 -85 56 -68" stroke="#16a34a" strokeWidth="4" fill="none" />
                <ellipse
                  cx="60"
                  cy="-66"
                  rx="32"
                  ry="14"
                  transform={`rotate(${isDry ? 38 : 14} 60 -66)`}
                  fill={leafColor}
                  stroke={leafHighlight}
                  strokeWidth="1.5"
                  style={{ transition: 'all 0.6s ease' }}
                />

                {/* Top Crown Leaf */}
                <ellipse
                  cx="0"
                  cy="-128"
                  rx="18"
                  ry="28"
                  fill={leafColor}
                  stroke={leafHighlight}
                  strokeWidth="1.5"
                  style={{ transition: 'all 0.6s ease' }}
                />
              </g>

              {/* Ceramic Soil Pot */}
              <polygon
                points="115,195 285,195 262,285 138,285"
                fill="#9a3412"
                stroke="#ea580c"
                strokeWidth="2.5"
              />
              <rect x="106" y="185" width="188" height="18" rx="5" fill="#c2410c" stroke="#fb923c" strokeWidth="1.5" />

              {/* Soil Top & Moisture Texture */}
              <ellipse
                cx="200"
                cy="192"
                rx="84"
                ry="12"
                fill={soilColor}
                stroke="#431407"
                strokeWidth="2"
                style={{ transition: 'fill 0.5s ease' }}
              />

              {/* Moisture Drops on Soil if Wet */}
              {moisture > 60 && (
                <g fill="#38bdf8" fillOpacity="0.8">
                  <circle cx="165" cy="192" r="3" />
                  <circle cx="215" cy="195" r="3.5" />
                  <circle cx="235" cy="190" r="2.8" />
                </g>
              )}

              {/* Bottom Status Tag */}
              <text x="200" y="308" textAnchor="middle" fill={soilCondition.color} fontSize="13" fontWeight="700" fontFamily="JetBrains Mono">
                {soilCondition.plantLabel} ({moisture.toFixed(1)}%)
              </text>
            </svg>
          </div>
        </div>

        {/* Botanical Condition Breakdown */}
        <div className="lab-panel" style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          <div className="panel-header">
            <div className="panel-title">
              <Droplets size={18} color="#00d8ff" />
              Plant Stress &amp; Recovery States
            </div>
          </div>

          {[
            {
              key: 'DRY',
              range: '0% – 30% Moisture',
              title: 'DRY — Plant Drooped / Dehydration Stress',
              desc: 'Soil pores lack water; turgor pressure drops, causing stems and leaves to wilt. Automatic irrigation triggers immediately.',
              color: '#ef4444',
              testVal: 18,
            },
            {
              key: 'MODERATE',
              range: '31% – 60% Moisture',
              title: 'MODERATE — Normal Plant State',
              desc: 'Soil retains balanced moisture. Leaf turgor stabilizes and normal transpiration resumes.',
              color: '#f59e0b',
              testVal: 45,
            },
            {
              key: 'WET',
              range: '61% – 100% Moisture',
              title: 'HEALTHY — Well-Hydrated Soil & Vibrant Foliage',
              desc: 'Target moisture reached. Automatic irrigation turns OFF the pump to prevent root rot and water waste.',
              color: '#10b981',
              testVal: 78,
            },
          ].map((state) => {
            const active = soilCondition.key === state.key;
            return (
              <div
                key={state.key}
                style={{
                  padding: '0.8rem 0.9rem',
                  borderRadius: '10px',
                  border: active ? `1px solid ${state.color}` : '1px solid rgba(56,189,248,0.14)',
                  background: active ? 'rgba(0, 216, 255, 0.08)' : 'rgba(6, 12, 26, 0.7)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    {state.key === 'DRY' ? (
                      <AlertTriangle size={15} color={state.color} />
                    ) : (
                      <CheckCircle2 size={15} color={state.color} />
                    )}
                    <span style={{ fontWeight: 700, fontSize: '0.84rem', color: '#f8fafc' }}>
                      {state.title}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="btn btn-sm"
                    onClick={() => onChangeMoisture(state.testVal)}
                  >
                    Test {state.testVal}%
                  </button>
                </div>
                <div style={{ fontSize: '0.74rem', color: state.color, marginTop: '0.25rem', fontFamily: 'var(--font-mono)' }}>
                  {state.range} {active ? '· CURRENT STATE' : ''}
                </div>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', marginTop: '0.3rem', lineHeight: 1.45 }}>
                  {state.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
