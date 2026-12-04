import React from 'react';
import { PhoneCall, Mail, TrainFront } from 'lucide-react';

export default function Footer() {
  return (
    <footer
      id="contact"
      style={{
        backgroundColor: '#111111',
        color: '#FFFFFF',
        borderTop: '2.5px solid #111111',
        padding: '34px 28px',
      }}
    >
      <div
        style={{
          maxWidth: '1160px',
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '20px',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              color: '#FFC436',
              fontFamily: 'var(--font-display)',
              fontWeight: 700,
              fontSize: '1.05rem',
            }}
          >
            <TrainFront size={20} />
            TRAIN JUNCTION • DYNAMIC TRAIN TRACKING SYSTEM
          </div>
          <p style={{ fontSize: '0.84rem', color: '#D4D4D4' }}>
            Safety | Security | Punctuality — Real-Time Railway Telemetry &amp; Reservation UI
          </p>
        </div>

        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', fontSize: '0.86rem' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <PhoneCall size={15} color="#FFC436" /> Rail Helpline: 139
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Mail size={15} color="#FFC436" /> support@trainjunction.in
          </span>
        </div>
      </div>
    </footer>
  );
}
