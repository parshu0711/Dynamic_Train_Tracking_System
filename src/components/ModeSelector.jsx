import React from 'react';
import { Bus, TrainFront, Plane, Flag, Hotel, Ship, MoreHorizontal } from 'lucide-react';

const MODES = [
  { id: 'bus', label: 'Bus', icon: Bus },
  { id: 'train', label: 'Train', icon: TrainFront },
  { id: 'flight', label: 'Flight', icon: Plane },
  { id: 'tour', label: 'Tour', icon: Flag },
  { id: 'hotel', label: 'Hotel', icon: Hotel },
  { id: 'cruise', label: 'Cruise', icon: Ship },
  { id: 'more', label: 'More', icon: MoreHorizontal },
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
          maxWidth: '920px',
          width: '100%',
        }}
      >
        {MODES.map((mode, idx) => {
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
                  padding: '8px 18px',
                  borderRadius: '9999px',
                  border: isActive ? '2px solid #111111' : '2px solid transparent',
                  backgroundColor: isActive ? '#FFC436' : 'transparent',
                  color: '#111111',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-display)',
                  fontWeight: isActive ? 700 : 600,
                  fontSize: '0.82rem',
                  transition: 'all 0.15s ease',
                }}
              >
                <Icon size={20} strokeWidth={isActive ? 2.4 : 1.9} />
                <span>{mode.label}</span>
              </button>
              {idx < MODES.length - 1 && (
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
        @media (max-width: 720px) {
          .mode-divider { display: none !important; }
        }
      `}</style>
    </div>
  );
}
