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
  'TIME SERIES & LSTM'
];

const MarqueeTicker = () => {
  return (
    <div
      aria-label="Core Technical Competencies"
      className="nuance-ticker-strip"
    >
      <div className="ticker-fade-mask-left" aria-hidden="true" />
      <div className="ticker-fade-mask-right" aria-hidden="true" />

      <div className="nuance-ticker-track">
        {[0, 1].map((copyIdx) => (
          <div key={copyIdx} className="nuance-ticker-group" aria-hidden={copyIdx === 1}>
            {TICKER_ITEMS.map((item, idx) => (
              <span key={idx} className="nuance-ticker-item">
                <span className="nuance-green-dot" aria-hidden="true" />
                <span className="ticker-text">{item}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarqueeTicker;
