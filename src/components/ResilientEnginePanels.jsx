import React, { useState } from 'react';
import {
  GitCommitHorizontal,
  Users,
  MessageSquareText,
  Gauge,
  Send,
  CheckCircle2,
  Signal,
  ShieldAlert,
} from 'lucide-react';
import { LIVE_TRAINS } from '../data/railwayData';
import { buildSmsPayload, computeMLEstimate } from '../utils/trackingEngine';

export default function ResilientEnginePanels({
  selectedTrainNumber,
  conditionId,
  smsTriggerCount,
  smsTargetStation,
}) {
  const train = LIVE_TRAINS.find((t) => t.number === selectedTrainNumber) || LIVE_TRAINS[0];

  const [customPings, setCustomPings] = useState({});
  const [smsReplies, setSmsReplies] = useState([]);

  const pingsForTrain = [
    ...(customPings[train.number] || []),
    ...train.peerPings,
  ];

  const ml = computeMLEstimate({
    train,
    entryCode: train.route[0].code,
    exitCode: train.route[train.route.length - 1].code,
    conditionId,
    offlineSecondsElapsed: 0,
  });

  const handleSendPeerPing = () => {
    const newPing = {
      id: `P-${Math.floor(100 + Math.random() * 899)}`,
      carrier: 'Your Device GPS',
      coach: 'Live Rider',
      lat: (28.6 + Math.random() * 2).toFixed(4),
      lng: (76.7 + Math.random() * 1.5).toFixed(4),
      speed: train.speedKmph,
      ago: 'Just now',
    };
    setCustomPings((prev) => ({
      ...prev,
      [train.number]: [newPing, ...(prev[train.number] || [])],
    }));
  };

  const handleSendSms = () => {
    const payload = buildSmsPayload(train, smsTargetStation || train.currentStationCode);
    const replyText = `[TRAIN JUNCTION SMS] ${train.number} ${train.name}: Last at ${train.currentStationName} (PF ${train.platform}). ML Est. Delay: +${ml.mlPredictedDelay}m. ETA to ${train.to}: ${ml.remainingMinutes} mins.`;
    setSmsReplies((prev) => [{ query: payload, reply: replyText, id: Date.now() }, ...prev]);
  };

  return (
    <section
      style={{
        maxWidth: '1160px',
        margin: '32px auto 0',
        padding: '0 24px',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
      }}
    >
      {/* Row 1: Train Ahead + Peer Pings */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '20px',
        }}
      >
        {/* Method: Checking the Train Ahead (Slides 6 & 7) */}
        <div
          id="panel-ahead"
          style={{
            backgroundColor: '#FFFFFF',
            border: '2.5px solid #111111',
            borderRadius: '20px',
            padding: '22px',
            boxShadow: 'var(--shadow-ink)',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="badge badge-amber">
              <GitCommitHorizontal size={13} /> CORRIDOR TRAIN AHEAD
            </span>
            <span className="badge badge-dark">{train.corridor}</span>
          </div>

          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.22rem' }}>
            Leading Train Delay Detection
          </h3>

          <div
            style={{
              backgroundColor: '#FFF9E6',
              border: '2px solid #111111',
              borderRadius: '14px',
              padding: '14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong>
                {train.leadingTrain.number} — {train.leadingTrain.name}
              </strong>
              <span className="badge badge-delay">+{train.leadingTrain.delayMins}m Delayed</span>
            </div>
            <div style={{ fontSize: '0.84rem', color: '#404040' }}>
              Running <strong>{train.leadingTrain.aheadByKm} km ahead</strong> near{' '}
              <strong>{train.leadingTrain.aheadStation}</strong>
            </div>
            <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>
              Cause: {train.leadingTrain.reason}
            </div>
          </div>

          <div
            style={{
              backgroundColor: '#111111',
              color: '#FFFFFF',
              borderRadius: '12px',
              padding: '10px 14px',
              fontSize: '0.82rem',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <ShieldAlert size={16} color="#FFC436" style={{ flexShrink: 0 }} />
            <span>
              ML Model automatically propagates <strong>+{ml.leadingDelayImpact}m</strong> early
              slowdown warning into your {train.number} ETA.
            </span>
          </div>
        </div>

        {/* Method: Sharing Location Between Passengers (Slides 8 & 9) */}
        <div
          id="panel-peers"
          style={{
            backgroundColor: '#FFFFFF',
            border: '2.5px solid #111111',
            borderRadius: '20px',
            padding: '22px',
            boxShadow: 'var(--shadow-ink)',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="badge badge-amber">
              <Users size={13} /> CROWDSOURCED PEER PINGS
            </span>
            <button
              type="button"
              onClick={handleSendPeerPing}
              className="btn-ink"
              style={{ padding: '6px 12px', fontSize: '0.76rem' }}
            >
              <Signal size={13} /> Send My GPS Ping
            </button>
          </div>

          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.22rem' }}>
            Multi-Carrier Passenger Mesh ({pingsForTrain.length} Active)
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '210px', overflowY: 'auto' }}>
            {pingsForTrain.map((ping) => (
              <div
                key={ping.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '9px 12px',
                  border: '1.5px solid #111111',
                  borderRadius: '12px',
                  backgroundColor: '#FFFDF7',
                  fontSize: '0.82rem',
                }}
              >
                <div>
                  <strong>{ping.carrier}</strong> • Coach {ping.coach}
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.73rem', color: '#525252' }}>
                    {ping.lat}, {ping.lng} • {ping.speed} km/h
                  </div>
                </div>
                <span className="badge badge-ontime">{ping.ago}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2: 6-7d Smart Speed Cache + Zero-Data SMS Rescue */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '20px',
        }}
      >
        {/* 6-7d Segment Speeds (Slides 4 & 5) */}
        <div
          id="panel-ml"
          style={{
            backgroundColor: '#FFF9E6',
            border: '2.5px solid #111111',
            borderRadius: '20px',
            padding: '22px',
            boxShadow: 'var(--shadow-ink)',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          <span className="badge badge-dark" style={{ alignSelf: 'flex-start' }}>
            <Gauge size={13} /> 6–7 DAY SEGMENT SPEED CACHE
          </span>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>
            Offline Smooth Progress (Distance = Speed × Time)
          </h3>

          <div style={{ display: 'grid', gap: '8px' }}>
            {train.segmentSpeeds7d.map((seg) => (
              <div
                key={seg.segment}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  backgroundColor: '#FFFFFF',
                  border: '1.5px solid #111111',
                  borderRadius: '10px',
                  padding: '8px 12px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.8rem',
                }}
              >
                <strong>{seg.segment}</strong>
                <span>
                  Avg: <strong>{seg.avgKmph} km/h</strong> ({seg.minKmph}–{seg.maxKmph})
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Zero-Data SMS Rescue (Slides 10 & 11) */}
        <div
          id="panel-sms"
          style={{
            backgroundColor: '#FFC436',
            border: '2.5px solid #111111',
            borderRadius: '20px',
            padding: '22px',
            boxShadow: 'var(--shadow-ink)',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          <span className="badge badge-dark" style={{ alignSelf: 'flex-start' }}>
            <MessageSquareText size={13} /> ZERO-DATA SMS RESCUE
          </span>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>
            1-Tap SMS Fallback for Dead Zones
          </h3>

          <div
            style={{
              backgroundColor: '#FFFFFF',
              border: '2px solid #111111',
              borderRadius: '14px',
              padding: '12px 14px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '10px',
              flexWrap: 'wrap',
            }}
          >
            <div>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#525252' }}>
                PRE-FILLED SMS PAYLOAD
              </div>
              <code style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.96rem' }}>
                {buildSmsPayload(train, smsTargetStation || train.currentStationCode)}
              </code>
            </div>
            <button type="button" className="btn-ink" onClick={handleSendSms}>
              <Send size={14} /> Send SMS
            </button>
          </div>

          {smsTriggerCount > 0 && smsReplies.length === 0 && (
            <div style={{ fontSize: '0.82rem', fontWeight: 700 }}>
              SMS Rescue opened — tap &ldquo;Send SMS&rdquo; above to simulate cloud reply.
            </div>
          )}

          {smsReplies.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {smsReplies.slice(0, 2).map((item) => (
                <div
                  key={item.id}
                  style={{
                    backgroundColor: '#E8F8EE',
                    border: '1.5px solid #111111',
                    borderRadius: '12px',
                    padding: '10px 12px',
                    fontSize: '0.82rem',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '8px',
                  }}
                >
                  <CheckCircle2 size={16} color="#0D6E35" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{item.reply}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Row 3: Traditional vs. Unified 4-Method Engine Comparison (Slide 13) */}
      <div
        style={{
          backgroundColor: '#FFFFFF',
          border: '2.5px solid #111111',
          borderRadius: '20px',
          padding: '22px',
          boxShadow: 'var(--shadow-ink)',
          overflowX: 'auto',
        }}
      >
        <div style={{ marginBottom: '14px' }}>
          <span className="badge badge-amber">RESILIENT PERFORMANCE MATRIX</span>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', marginTop: '6px' }}>
            Traditional Trackers vs. Unified 4-Method Engine
          </h3>
        </div>

        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: '0.88rem',
            minWidth: '580px',
          }}
        >
          <thead>
            <tr style={{ backgroundColor: '#111111', color: '#FFC436', textAlign: 'left' }}>
              <th style={{ padding: '12px 14px', border: '1.5px solid #111111' }}>Network Condition</th>
              <th style={{ padding: '12px 14px', border: '1.5px solid #111111' }}>Traditional Apps</th>
              <th style={{ padding: '12px 14px', border: '1.5px solid #111111' }}>
                Train Junction (4-Method Engine)
              </th>
            </tr>
          </thead>
          <tbody>
            {[
              {
                cond: 'Strong Internet (4G/5G)',
                trad: 'Shows live status only',
                ours: 'Live status + silently prefetches 6–7d speeds, anchor & leading-train delay',
              },
              {
                cond: 'Weak / Spotty Signal',
                trad: 'Request times out or freezes screen',
                ours: 'Merges multi-carrier passenger Peer Pings + GPS + cached segment speeds',
              },
              {
                cond: 'No Internet (Dead Zone)',
                trad: 'Shows error or static offline timetable',
                ours: 'Anchor + Smooth Speed (D = S × T) + ML ETA + 1-tap SMS Rescue',
              },
            ].map((row) => (
              <tr key={row.cond} style={{ backgroundColor: '#FFFDF7' }}>
                <td style={{ padding: '11px 14px', border: '1.5px solid #111111', fontWeight: 700 }}>
                  {row.cond}
                </td>
                <td style={{ padding: '11px 14px', border: '1.5px solid #111111', color: '#525252' }}>
                  {row.trad}
                </td>
                <td style={{ padding: '11px 14px', border: '1.5px solid #111111', fontWeight: 600 }}>
                  {row.ours}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
