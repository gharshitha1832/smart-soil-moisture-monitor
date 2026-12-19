import React from 'react';
import { CheckCircle2, Cpu, Info, PlusCircle, Power, Trash2 } from 'lucide-react';
import { HARDWARE_COMPONENTS } from '../data/labData';

export default function ComponentSidebar({
  placedComponents,
  onToggleComponent,
  selectedComponentId,
  onSelectComponent,
  onPlaceAll,
  onAutoWire,
  isWired,
  onVerifyCircuit,
  circuitVerified,
}) {
  const items = Object.values(HARDWARE_COMPONENTS);

  return (
    <div className="lab-panel" style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
      <div className="panel-header" style={{ marginBottom: '0.2rem' }}>
        <div>
          <div className="panel-title">
            <Cpu size={17} color="#00d8ff" />
            Hardware Inventory
          </div>
          <div className="panel-subtitle">Place &amp; inspect IoT modules</div>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
        {items.map((comp) => {
          const isPlaced = Boolean(placedComponents[comp.id]);
          const isSelected = selectedComponentId === comp.id;

          return (
            <div
              key={comp.id}
              onClick={() => onSelectComponent(comp.id)}
              style={{
                padding: '0.58rem 0.68rem',
                borderRadius: '10px',
                border: isSelected
                  ? `1px solid ${comp.color}`
                  : '1px solid rgba(56, 189, 248, 0.14)',
                background: isSelected
                  ? 'rgba(0, 216, 255, 0.09)'
                  : 'rgba(6, 12, 26, 0.85)',
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.4rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <span
                    style={{
                      width: '9px',
                      height: '9px',
                      borderRadius: '50%',
                      background: isPlaced ? comp.color : '#334155',
                      boxShadow: isPlaced ? `0 0 8px ${comp.color}` : 'none',
                    }}
                  />
                  <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#f1f5f9' }}>
                    {comp.shortName}
                  </span>
                </div>

                <button
                  type="button"
                  className="btn btn-sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleComponent(comp.id);
                  }}
                  style={{
                    padding: '0.2rem 0.48rem',
                    fontSize: '0.7rem',
                    borderColor: isPlaced ? 'rgba(16,185,129,0.45)' : 'rgba(0,216,255,0.4)',
                    color: isPlaced ? '#6ee7b7' : '#7dd3fc',
                  }}
                  title={isPlaced ? 'Remove from workbench' : 'Place on workbench'}
                >
                  {isPlaced ? (
                    <>
                      <Trash2 size={11} /> Remove
                    </>
                  ) : (
                    <>
                      <PlusCircle size={11} /> Add
                    </>
                  )}
                </button>
              </div>

              <div
                style={{
                  marginTop: '0.25rem',
                  fontSize: '0.7rem',
                  color: 'var(--text-muted)',
                  display: 'flex',
                  justifyContent: 'space-between',
                }}
              >
                <span>{comp.category}</span>
                <span style={{ color: comp.color }}>{comp.badge}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          borderTop: '1px solid rgba(56, 189, 248, 0.14)',
          paddingTop: '0.7rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.45rem',
        }}
      >
        <button type="button" className="btn btn-cyan" onClick={onPlaceAll}>
          <PlusCircle size={14} />
          Place All Components
        </button>
        <button type="button" className="btn" onClick={onAutoWire}>
          <Power size={14} color="#00d8ff" />
          {isWired ? 'Re-Apply Jumper Wires' : 'Auto-Wire Jumper Cables'}
        </button>
        <button type="button" className="btn btn-start" onClick={onVerifyCircuit}>
          <CheckCircle2 size={14} />
          {circuitVerified ? 'Circuit Verified ✓' : 'Verify Connections'}
        </button>
      </div>

      <div
        style={{
          fontSize: '0.73rem',
          color: 'var(--text-secondary)',
          background: 'rgba(0, 216, 255, 0.06)',
          border: '1px solid rgba(0, 216, 255, 0.16)',
          borderRadius: '8px',
          padding: '0.55rem 0.65rem',
          display: 'flex',
          gap: '0.45rem',
          alignItems: 'flex-start',
        }}
      >
        <Info size={14} color="#00d8ff" style={{ flexShrink: 0, marginTop: '2px' }} />
        <span>
          Click any board or sensor on the workbench to inspect its pins, voltage ratings, and role.
        </span>
      </div>
    </div>
  );
}
