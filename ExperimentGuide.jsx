import React from 'react';
import { BookOpen, CheckCircle2, Circle, Sparkles } from 'lucide-react';
import { EXPERIMENT_STEPS } from '../data/labData';

export default function ExperimentGuide({
  completedStepsMap,
  onToggleStepManual,
  onNavigate,
}) {
  const completedCount = EXPERIMENT_STEPS.filter((s) => completedStepsMap[s.id]).length;
  const pct = Math.round((completedCount / EXPERIMENT_STEPS.length) * 100);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="lab-panel">
        <div className="panel-header">
          <div>
            <div className="panel-title">
              <BookOpen size={18} color="#00d8ff" />
              Experiment Title: IoT-Based Smart Soil Moisture Monitoring &amp; Automatic Irrigation System
            </div>
            <div className="panel-subtitle">
              Follow the guided 15-step laboratory procedure. Progress updates automatically as you interact with the lab.
            </div>
          </div>
          <span className="sim-badge running">{pct}% Complete</span>
        </div>

        <div
          style={{
            padding: '0.85rem 1rem',
            borderRadius: '10px',
            background: 'rgba(0, 216, 255, 0.07)',
            border: '1px solid rgba(0, 216, 255, 0.22)',
            marginBottom: '1rem',
          }}
        >
          <div style={{ fontSize: '0.76rem', textTransform: 'uppercase', color: '#67e8f9', fontWeight: 700 }}>
            Objective
          </div>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-primary)', marginTop: '0.3rem', lineHeight: 1.5 }}>
            To monitor soil moisture using an IoT-based sensor connected to ESP32 and automatically
            control a water pump according to soil moisture conditions while transmitting data to a
            cloud platform.
          </p>
        </div>

        {/* Progress Bar */}
        <div style={{ marginBottom: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.4rem' }}>
            <span style={{ color: 'var(--text-secondary)' }}>
              Completed {completedCount} of {EXPERIMENT_STEPS.length} Steps
            </span>
            <span className="font-mono" style={{ color: '#34d399', fontWeight: 700 }}>
              {pct}%
            </span>
          </div>
          <div
            style={{
              height: '10px',
              borderRadius: '999px',
              background: 'rgba(255,255,255,0.08)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${pct}%`,
                height: '100%',
                background: 'linear-gradient(90deg, #00d8ff, #10b981)',
                transition: 'width 0.35s ease',
              }}
            />
          </div>
        </div>

        {/* Steps Checklist */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
          {EXPERIMENT_STEPS.map((step) => {
            const done = Boolean(completedStepsMap[step.id]);
            return (
              <div
                key={step.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  padding: '0.72rem 0.9rem',
                  borderRadius: '10px',
                  border: done
                    ? '1px solid rgba(16, 185, 129, 0.4)'
                    : '1px solid rgba(56, 189, 248, 0.14)',
                  background: done ? 'rgba(16, 185, 129, 0.08)' : 'rgba(6, 12, 26, 0.75)',
                }}
              >
                <div
                  onClick={() => onToggleStepManual(step.id)}
                  style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', cursor: 'pointer', flex: 1 }}
                >
                  {done ? (
                    <CheckCircle2 size={18} color="#22c55e" style={{ flexShrink: 0 }} />
                  ) : (
                    <Circle size={18} color="#64748b" style={{ flexShrink: 0 }} />
                  )}
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 600, color: done ? '#d1fae5' : '#f1f5f9' }}>
                      Step {step.id}: {step.title}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                      {step.hint}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={() => {
                    if (step.id <= 5) onNavigate('virtual-lab');
                    else if (step.id === 6) onNavigate('circuit-design');
                    else if (step.id === 7 || step.id === 14) onNavigate('cloud-dashboard');
                    else if (step.id === 8 || step.id === 9 || step.id === 12) onNavigate('irrigation-control');
                    else if (step.id === 11) onNavigate('soil-monitor');
                    else if (step.id === 13) onNavigate('plant-health');
                    else onNavigate('live-graphs');
                  }}
                >
                  <Sparkles size={12} /> Go
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
