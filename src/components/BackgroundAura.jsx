import React from 'react';

/**
 * BackgroundAura / Architectural Grid Background
 * Recreates the exact Nuance portfolio background:
 * Clean warm paper cream #faf9f5 with 1440px framed vertical boundary lines.
 */
const BackgroundAura = () => {
  return (
    <div
      className="global-bg-container"
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
        backgroundColor: 'var(--bg, #faf9f5)'
      }}
    >
      {/* 1440px Framed Vertical Boundary Guidelines (Nuance "Bg Lines") */}
      <div
        style={{
          width: '100%',
          maxWidth: 'var(--container, 1440px)',
          height: '100%',
          margin: '0 auto',
          position: 'relative',
          borderLeft: '1px solid var(--border-subtle, #c6c6c6)',
          borderRight: '1px solid var(--border-subtle, #c6c6c6)'
        }}
      >
        {/* Subtle interior vertical guideline */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: '50%',
            width: '1px',
            background: 'linear-gradient(to bottom, transparent, rgba(198, 198, 198, 0.35) 20%, rgba(198, 198, 198, 0.35) 80%, transparent)',
            opacity: 0.5
          }}
        />
      </div>
    </div>
  );
};

export default BackgroundAura;
