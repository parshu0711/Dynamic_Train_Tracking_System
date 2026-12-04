import React from 'react';
import { Bell, Radio, ShieldCheck, Zap, ArrowUpRight, MapPinned } from 'lucide-react';
import { LIVE_TRAINS, NETWORK_ALERTS } from '../data/railwayData';

export default function TelemetrySection({ onTrackTrain }) {
  return (
    <section
      id="alerts"
      style={{
        maxWidth: '1160px',
        margin: '40px auto',
        padding: '0 24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '32px',
      }}
    >
      {/* Live Network Radar Cards */}
      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '18px',
          }}
        >
          <div>
            <span className="badge badge-amber">REAL-TIME CORRIDOR FEED</span>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.65rem',
                fontWeight: 700,
                marginTop: '6px',
              }}
            >
              Active Trains on Network
            </h2>
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', fontWeight: 600 }}>
            Click any train to open live telemetry
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '16px',
          }}
        >
          {LIVE_TRAINS.map((train) => {
            const pct = Math.round((train.distanceCoveredKm / train.totalDistanceKm) * 100);
            return (
              <div
                key={train.number}
                onClick={() => onTrackTrain(train.number)}
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '2px solid #111111',
                  borderRadius: '18px',
                  padding: '18px',
                  boxShadow: 'var(--shadow-ink-sm)',
                  cursor: 'pointer',
                  transition: 'transform 0.14s ease, box-shadow 0.14s ease',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translate(-2px, -2px)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-ink)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.boxShadow = 'var(--shadow-ink-sm)';
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="badge badge-dark">{train.number}</span>
                  <span
                    className={`badge ${train.delayMins === 0 ? 'badge-ontime' : 'badge-delay'}`}
                  >
                    {train.status}
                  </span>
                </div>

                <div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem' }}>
                    {train.name}
                  </h3>
                  <div style={{ fontSize: '0.84rem', color: '#525252', fontWeight: 600 }}>
                    {train.fromName} → {train.toName}
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: '#FFF9E6',
                    border: '1.5px solid #111111',
                    borderRadius: '10px',
                    padding: '8px 10px',
                    fontSize: '0.82rem',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                    <span>At: {train.currentStationName}</span>
                    <span>{train.speedKmph} km/h</span>
                  </div>
                  <div
                    style={{
                      marginTop: '6px',
                      height: '6px',
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #111111',
                      borderRadius: '9999px',
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        width: `${pct}%`,
                        height: '100%',
                        backgroundColor: '#FFC436',
                      }}
                    />
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: '0.8rem',
                    fontWeight: 700,
                  }}
                >
                  <span>PF {train.platform} • Next: {train.nextStationName}</span>
                  <ArrowUpRight size={16} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Network Alerts + Core Pillars */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '20px',
        }}
      >
        {/* Alerts Box */}
        <div
          style={{
            backgroundColor: '#FFF9E6',
            border: '2.5px solid #111111',
            borderRadius: '20px',
            padding: '22px',
            boxShadow: 'var(--shadow-ink)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
            <span
              style={{
                backgroundColor: '#FFC436',
                border: '2px solid #111111',
                borderRadius: '10px',
                padding: '7px',
                display: 'inline-flex',
              }}
            >
              <Bell size={18} />
            </span>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>
              Live Railway Alerts
            </h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {NETWORK_ALERTS.map((alert) => (
              <div
                key={alert.id}
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '1.5px solid #111111',
                  borderRadius: '12px',
                  padding: '12px 14px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                  <strong style={{ fontSize: '0.9rem' }}>{alert.title}</strong>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#525252' }}>
                    {alert.time}
                  </span>
                </div>
                <p style={{ fontSize: '0.82rem', color: '#404040', marginTop: '4px' }}>
                  {alert.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* System Capabilities Box */}
        <div
          style={{
            backgroundColor: '#FFC436',
            border: '2.5px solid #111111',
            borderRadius: '20px',
            padding: '22px',
            boxShadow: 'var(--shadow-ink)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '14px',
          }}
        >
          <div>
            <span className="badge badge-dark">JUNCTION ARCHITECTURE</span>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', marginTop: '8px' }}>
              Built for Safety, Security &amp; Punctuality
            </h3>
          </div>

          <div style={{ display: 'grid', gap: '10px' }}>
            {[
              {
                icon: Radio,
                title: 'Dynamic GPS + Signal Telemetry',
                desc: 'Sub-minute train position updates with live platform & speed indicators.',
              },
              {
                icon: ShieldCheck,
                title: 'Instant PNR & Chart Verification',
                desc: 'Verify passenger confirmation, berth allocation, and chart status in one click.',
              },
              {
                icon: Zap,
                title: 'Smart Coach Vacancy Matrix',
                desc: 'Inspect real-time berth availability across 1A, 2A, 3A, CC, EC, and SL.',
              },
              {
                icon: MapPinned,
                title: 'Multi-Modal Corridor Ready',
                desc: 'Unified hub for Rail, Metro, Bus, Flight, and Last-Mile transit links.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '2px solid #111111',
                    borderRadius: '12px',
                    padding: '10px 14px',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '12px',
                  }}
                >
                  <Icon size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{item.title}</div>
                    <div style={{ fontSize: '0.8rem', color: '#404040' }}>{item.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
