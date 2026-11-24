import React from 'react';

const TICKER_ITEMS = [
  'FULL-STACK DEVELOPMENT',
  'AI & MACHINE LEARNING',
  'REACT.JS & NEXT.JS',
  'PYTHON & DJANGO',
  'RESTFUL APIS',
  'POSTGRESQL & MONGODB',
  'SYSTEM ARCHITECTURE',
  'DOCKER & CLOUD',
  'COMPUTER VISION',
  'TIME SERIES & LSTM',
  'FASTAPI & NODE.JS',
  'RESPONSIVE UI/UX'
];

const MarqueeTicker = () => {
  return (
    <div
      aria-label="Core Technology Competencies"
      className="marquee-ticker-container"
      style={{
        width: '100%',
        overflow: 'hidden',
        borderTop: '1px solid var(--border-subtle)',
        borderBottom: '1px solid var(--border-subtle)',
        background: 'rgba(4, 7, 17, 0.65)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        paddingBlock: '0.9rem',
        position: 'relative',
        zIndex: 2,
        userSelect: 'none'
      }}
    >
      {/* Left/right edge gradient masks for smooth fade */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          bottom: 0,
          width: 'clamp(40px, 8vw, 100px)',
          background: 'linear-gradient(to right, var(--bg, #040711), transparent)',
          zIndex: 3,
          pointerEvents: 'none'
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          bottom: 0,
          width: 'clamp(40px, 8vw, 100px)',
          background: 'linear-gradient(to left, var(--bg, #040711), transparent)',
          zIndex: 3,
          pointerEvents: 'none'
        }}
      />

      <div className="marquee-track">
        {/* Render twice for continuous seamless infinite loop */}
        {[0, 1].map((copyIdx) => (
          <div key={copyIdx} className="marquee-group" aria-hidden={copyIdx === 1}>
            {TICKER_ITEMS.map((item, idx) => (
              <span key={idx} className="marquee-item">
                <span className="marquee-text">{item}</span>
                <span className="marquee-dot" aria-hidden="true">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarqueeTicker;
