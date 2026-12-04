import React from 'react';
import {
  Radio,
  GitCommitHorizontal,
  Users,
  Gauge,
  MessageSquareText,
  FileSearch,
  Ticket,
} from 'lucide-react';

const TRAIN_MODES = [
  { id: 'status', label: 'Live Tracking', icon: Radio },
  { id: 'ahead', label: 'Train Ahead', icon: GitCommitHorizontal },
  { id: 'peers', label: 'Peer Pings', icon: Users },
  { id: 'ml', label: 'Smart Speed ML', icon: Gauge },
  { id: 'sms', label: 'SMS Rescue', icon: MessageSquareText },
  { id: 'pnr', label: 'PNR Status', icon: FileSearch },
  { id: 'book', label: 'Book Ticket', icon: Ticket },
];

export default function ModeSelector({ activeMode, onSelectMode }) {
  return (
    <div
      style={{
        position: 'relative',
        zIndex: 20,
        marginTop: '-38px',
        padding: '0 24px',
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          backgroundColor: '#FFFFFF',
          border: '2.5px solid #111111',
          borderRadius: '9999px',
          boxShadow: 'var(--shadow-ink)',
          padding: '10px 18px',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          flexWrap: 'wrap',
          justifyContent: 'center',
          maxWidth: '1040px',
          width: '100%',
        }}
      >
        {TRAIN_MODES.map((mode, idx) => {
          const Icon = mode.icon;
          const isActive = activeMode === mode.id;
          return (
            <React.Fragment key={mode.id}>
              <button
                onClick={() => onSelectMode(mode.id)}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '8px 15px',
                  borderRadius: '9999px',
                  border: isActive ? '2px solid #111111' : '2px solid transparent',
                  backgroundColor: isActive ? '#FFC436' : 'transparent',
                  color: '#111111',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-display)',
                  fontWeight: isActive ? 700 : 600,
                  fontSize: '0.8rem',
                  transition: 'all 0.15s ease',
                }}
              >
                <Icon size={19} strokeWidth={isActive ? 2.4 : 1.9} />
                <span>{mode.label}</span>
              </button>
              {idx < TRAIN_MODES.length - 1 && (
                <span
                  className="mode-divider"
                  style={{
                    width: '1.5px',
                    height: '28px',
                    backgroundColor: '#D4D4D4',
                    margin: '0 2px',
                  }}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>

      <style>{`
        @media (max-width: 780px) {
          .mode-divider { display: none !important; }
        }
      `}</style>
    </div>
  );
}
