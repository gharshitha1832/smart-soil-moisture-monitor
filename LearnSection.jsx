import React, { useState } from 'react';
import { ArrowRight, GraduationCap, Search } from 'lucide-react';
import { EDUCATIONAL_TOPICS } from '../data/labData';

export default function LearnSection() {
  const [query, setQuery] = useState('');
  const [activeId, setActiveId] = useState(EDUCATIONAL_TOPICS[0].id);

  const filtered = EDUCATIONAL_TOPICS.filter(
    (t) =>
      t.title.toLowerCase().includes(query.toLowerCase()) ||
      t.summary.toLowerCase().includes(query.toLowerCase())
  );

  const activeTopic =
    EDUCATIONAL_TOPICS.find((t) => t.id === activeId) || EDUCATIONAL_TOPICS[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="lab-panel">
        <div className="panel-header">
          <div>
            <div className="panel-title">
              <GraduationCap size={18} color="#00d8ff" />
              Smart Agriculture &amp; IoT Learning Academy
            </div>
            <div className="panel-subtitle">
              Beginner-friendly concepts, signal diagrams, and real-world engineering examples (15 Core Topics)
            </div>
          </div>

          <div style={{ position: 'relative', width: '260px', maxWidth: '100%' }}>
            <Search
              size={14}
              color="#64748b"
              style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              type="text"
              className="lab-input"
              style={{ paddingLeft: '2rem' }}
              placeholder="Search IoT topics..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="lab-split">
          {/* Topic List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', maxHeight: '540px', overflowY: 'auto' }}>
            {filtered.map((topic) => (
              <button
                key={topic.id}
                type="button"
                onClick={() => setActiveId(topic.id)}
                style={{
                  textAlign: 'left',
                  padding: '0.62rem 0.75rem',
                  borderRadius: '8px',
                  border:
                    activeId === topic.id
                      ? '1px solid rgba(0, 216, 255, 0.55)'
                      : '1px solid rgba(56, 189, 248, 0.12)',
                  background:
                    activeId === topic.id
                      ? 'rgba(0, 216, 255, 0.12)'
                      : 'rgba(6, 12, 26, 0.8)',
                  color: 'var(--text-primary)',
                  cursor: 'pointer',
                }}
              >
                <div style={{ fontSize: '0.8rem', fontWeight: 600 }}>{topic.title}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.18rem' }}>
                  {topic.summary}
                </div>
              </button>
            ))}
          </div>

          {/* Active Topic Content */}
          <div
            style={{
              background: 'rgba(5, 10, 22, 0.85)',
              border: '1px solid rgba(56, 189, 248, 0.2)',
              borderRadius: '12px',
              padding: '1.15rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
            }}
          >
            <div>
              <h2 className="font-display" style={{ fontSize: '1.15rem', color: '#67e8f9' }}>
                {activeTopic.title}
              </h2>
              <p style={{ fontSize: '0.84rem', color: '#94a9c9', marginTop: '0.25rem' }}>
                {activeTopic.summary}
              </p>
            </div>

            {/* Concept Block Diagram */}
            <div
              style={{
                padding: '0.85rem',
                borderRadius: '10px',
                background: 'rgba(0, 216, 255, 0.05)',
                border: '1px solid rgba(0, 216, 255, 0.18)',
              }}
            >
              <div style={{ fontSize: '0.72rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.55rem' }}>
                Signal &amp; Workflow Diagram
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.45rem' }}>
                {activeTopic.diagram.map((node, idx) => (
                  <React.Fragment key={node}>
                    <div
                      style={{
                        padding: '0.42rem 0.72rem',
                        borderRadius: '8px',
                        background: 'rgba(12, 22, 43, 0.95)',
                        border: '1px solid rgba(0, 216, 255, 0.35)',
                        fontSize: '0.78rem',
                        fontWeight: 600,
                        color: '#e0f2fe',
                      }}
                    >
                      {node}
                    </div>
                    {idx < activeTopic.diagram.length - 1 && <ArrowRight size={15} color="#00d8ff" />}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.76rem', textTransform: 'uppercase', color: '#34d399', fontWeight: 700, marginBottom: '0.3rem' }}>
                Simple Engineering Explanation
              </div>
              <p style={{ fontSize: '0.88rem', lineHeight: 1.65, color: 'var(--text-primary)' }}>
                {activeTopic.explanation}
              </p>
            </div>

            <div
              style={{
                padding: '0.8rem 0.95rem',
                borderRadius: '10px',
                background: 'rgba(16, 185, 129, 0.08)',
                border: '1px solid rgba(16, 185, 129, 0.25)',
                fontSize: '0.83rem',
                color: '#d1fae5',
              }}
            >
              <strong>Real-World Example:</strong> {activeTopic.example}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
