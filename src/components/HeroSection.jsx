import React from 'react';
import { ChevronRight, Radio } from 'lucide-react';
import IsometricJunctionArt from './IsometricJunctionArt';

export default function HeroSection({ onTrackNow }) {
  return (
    <section
      id="top"
      className="halftone-bg"
      style={{
        backgroundColor: '#FFC436',
        borderBottom: '2.5px solid #111111',
        padding: '44px 36px 74px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
          alignItems: 'center',
          gap: '28px',
          maxWidth: '1240px',
          margin: '0 auto',
        }}
      >
        {/* Left Copy Column (Theme: Picture 2, Features/Tagline: Picture 1) */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '18px' }}>
          <div className="badge badge-dark">
            <span className="live-dot" />
            4-METHOD RESILIENT RAIL ENGINE • NEVER FREEZES OFFLINE
          </div>

          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.4rem, 4.8vw, 4.1rem)',
              fontWeight: 700,
              lineHeight: 0.98,
              letterSpacing: '-0.03em',
              color: '#111111',
              textShadow: '3px 3px 0px #FFFFFF',
            }}
          >
            DYNAMIC TRAIN
            <br />
            TRACKING
            <br />
            SYSTEM
          </h1>

          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.1rem',
              fontWeight: 600,
              color: '#111111',
              backgroundColor: '#FFFFFF',
              border: '2px solid #111111',
              borderRadius: '9999px',
              padding: '6px 16px',
              boxShadow: 'var(--shadow-ink-sm)',
            }}
          >
            Safety &nbsp;|&nbsp; Security &nbsp;|&nbsp; Punctuality
          </p>

          <p
            style={{
              fontSize: '1rem',
              color: '#1F1F1F',
              maxWidth: '470px',
              fontWeight: 500,
            }}
          >
            Real-time locomotive GPS telemetry, dynamic junction routing, instant PNR verification,
            and smart seat availability in one unified command center.
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap', marginTop: '4px' }}>
            <button
              className="btn-ink"
              onClick={onTrackNow}
              style={{ padding: '12px 24px', fontSize: '0.98rem' }}
            >
              <Radio size={17} />
              Track Live Train
              <ChevronRight size={17} />
            </button>

            <a
              href="#workspace"
              className="btn-outline"
              style={{ padding: '11px 20px', fontSize: '0.94rem', textDecoration: 'none' }}
            >
              Book &amp; Check PNR
            </a>
          </div>
        </div>

        {/* Right Isometric Junction Artwork */}
        <div
          style={{
            position: 'relative',
            maxWidth: '600px',
            width: '100%',
            justifySelf: 'center',
          }}
        >
          <IsometricJunctionArt />
        </div>
      </div>
    </section>
  );
}
