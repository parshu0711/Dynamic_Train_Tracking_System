import React, { useEffect, useState } from 'react';
import {
  Ticket,
  FileSearch,
  Armchair,
  MapPin,
  ArrowLeftRight,
  Search,
  Gauge,
  Clock,
  CheckCircle2,
  AlertTriangle,
  TrainFront,
  Navigation,
  Wifi,
  WifiOff,
  SignalLow,
  Cpu,
  MessageSquareText,
  HardDriveDownload,
} from 'lucide-react';
import {
  STATIONS,
  TRAVEL_CLASSES,
  QUOTA_CATEGORIES,
  WEATHER_CONDITIONS,
  LIVE_TRAINS,
  PNR_RECORDS,
} from '../data/railwayData';
import {
  saveTrainPrefetchCache,
  computeMLEstimate,
  resolveTrackingMethod,
  buildSmsPayload,
} from '../utils/trackingEngine';

const TABS = [
  { id: 'status', label: 'Train Status', icon: MapPin },
  { id: 'book', label: 'Book Ticket', icon: Ticket },
  { id: 'pnr', label: 'PNR Status', icon: FileSearch },
  { id: 'vacancy', label: 'Vacancy', icon: Armchair },
];

export default function WorkspaceCard({
  activeTab,
  onTabChange,
  selectedTrainNumber,
  onSelectTrain,
  networkMode,
  onChangeNetworkMode,
  conditionId,
  onChangeConditionId,
  onTriggerSmsRescue,
}) {
  // Book Ticket State
  const [fromStation, setFromStation] = useState('NDLS');
  const [toStation, setToStation] = useState('ASR');
  const [travelDate, setTravelDate] = useState('2026-12-04');
  const [travelClass, setTravelClass] = useState('All Class');
  const [category, setCategory] = useState('General');
  const [searchTriggered, setSearchTriggered] = useState(false);
  const [bookedNotice, setBookedNotice] = useState(null);

  // PNR State
  const [pnrInput, setPnrInput] = useState('4521890341');
  const [pnrResult, setPnrResult] = useState(PNR_RECORDS['4521890341']);
  const [pnrError, setPnrError] = useState('');

  // Vacancy State
  const [vacancyTrain, setVacancyTrain] = useState('12013');

  // Active Tracked Train + Entry/Exit Stations + Smooth Offline Propagation
  const trackedTrain =
    LIVE_TRAINS.find((t) => t.number === selectedTrainNumber) || LIVE_TRAINS[0];

  const [entryCode, setEntryCode] = useState(trackedTrain.route[0].code);
  const [exitCode, setExitCode] = useState(
    trackedTrain.route[trackedTrain.route.length - 1].code
  );
  const [offlineSecondsElapsed, setOfflineSecondsElapsed] = useState(0);
  const [cachedInfo, setCachedInfo] = useState(null);

  // Sync entry/exit defaults and prefetch 6-7d cache when train changes while online
  useEffect(() => {
    setEntryCode(trackedTrain.route[0].code);
    setExitCode(trackedTrain.route[trackedTrain.route.length - 1].code);
    setOfflineSecondsElapsed(0);
    if (networkMode !== 'offline') {
      const saved = saveTrainPrefetchCache(trackedTrain);
      setCachedInfo(saved);
    }
  }, [trackedTrain.number, networkMode]);

  // Smooth Distance = Speed * Time Passed ticker when offline or weak signal
  useEffect(() => {
    if (networkMode === 'strong') {
      setOfflineSecondsElapsed(0);
      return;
    }
    const interval = setInterval(() => {
      setOfflineSecondsElapsed((s) => s + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [networkMode]);

  const mlEstimate = computeMLEstimate({
    train: trackedTrain,
    entryCode,
    exitCode,
    conditionId,
    offlineSecondsElapsed,
  });

  const activeMethod = resolveTrackingMethod(networkMode);
  const progressPct = Math.min(
    100,
    Math.round((mlEstimate.estimatedDistanceKm / trackedTrain.totalDistanceKm) * 100)
  );

  const handleSwap = () => {
    setFromStation(toStation);
    setToStation(fromStation);
  };

  const handleSearchTrains = (e) => {
    e.preventDefault();
    setSearchTriggered(true);
    setBookedNotice(null);
  };

  const handlePnrLookup = (e) => {
    e.preventDefault();
    const cleaned = pnrInput.trim();
    if (PNR_RECORDS[cleaned]) {
      setPnrResult(PNR_RECORDS[cleaned]);
      setPnrError('');
    } else if (/^\d{10}$/.test(cleaned)) {
      setPnrError('No live chart found for this 10-digit PNR. Try 4521890341 or 8219044120.');
      setPnrResult(null);
    } else {
      setPnrError('Please enter a valid 10-digit PNR number.');
      setPnrResult(null);
    }
  };

  const vacancyTrainObj =
    LIVE_TRAINS.find((t) => t.number === vacancyTrain) || LIVE_TRAINS[0];

  return (
    <section
      id="workspace"
      style={{
        maxWidth: '1160px',
        margin: '32px auto 0',
        padding: '0 24px',
      }}
    >
      <div
        style={{
          backgroundColor: '#FFFFFF',
          border: '2.5px solid #111111',
          borderRadius: '22px',
          boxShadow: 'var(--shadow-ink-lg)',
          overflow: 'hidden',
        }}
      >
        {/* Tab Bar */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            backgroundColor: '#FFF9E6',
            borderBottom: '2.5px solid #111111',
          }}
          className="workspace-tabs"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '9px',
                  padding: '16px 12px',
                  border: 'none',
                  borderBottom: isActive ? '4px solid #111111' : '4px solid transparent',
                  backgroundColor: isActive ? '#FFC436' : 'transparent',
                  color: '#111111',
                  fontFamily: 'var(--font-display)',
                  fontWeight: isActive ? 700 : 600,
                  fontSize: '0.96rem',
                  cursor: 'pointer',
                  transition: 'background-color 0.15s ease',
                }}
              >
                <Icon size={18} strokeWidth={isActive ? 2.4 : 1.9} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Area */}
        <div style={{ padding: '26px' }}>
          {/* ================= TRAIN STATUS (UNIFIED 4-METHOD ENGINE) ================= */}
          {activeTab === 'status' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {/* Network Signal Simulator + Active Method Banner */}
              <div
                style={{
                  backgroundColor: '#FFF9E6',
                  border: '2px solid #111111',
                  borderRadius: '16px',
                  padding: '14px 18px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <span className={`badge badge-${activeMethod.tone}`}>{activeMethod.badge}</span>
                    {cachedInfo && (
                      <span className="badge" style={{ backgroundColor: '#FFFFFF' }}>
                        <HardDriveDownload size={12} /> 6–7d Speeds &amp; Anchor Cached
                      </span>
                    )}
                  </div>
                  <span style={{ fontSize: '0.84rem', fontWeight: 600, color: '#333333' }}>
                    {activeMethod.description}
                  </span>
                </div>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {[
                    { id: 'strong', label: 'Strong 4G/5G', icon: Wifi },
                    { id: 'weak', label: 'Weak Signal', icon: SignalLow },
                    { id: 'offline', label: 'No Internet (Dead Zone)', icon: WifiOff },
                  ].map((mode) => {
                    const Icon = mode.icon;
                    const active = networkMode === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => onChangeNetworkMode(mode.id)}
                        className={active ? 'btn-ink' : 'btn-outline'}
                        style={{ padding: '7px 12px', fontSize: '0.78rem' }}
                      >
                        <Icon size={14} />
                        {mode.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Offline 1-Tap SMS Rescue Banner */}
              {networkMode === 'offline' && (
                <div
                  style={{
                    backgroundColor: '#111111',
                    color: '#FFC436',
                    border: '2px solid #111111',
                    borderRadius: '14px',
                    padding: '12px 18px',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>
                      Signal Dropped — Smooth Speed + ML Fallback Running ({offlineSecondsElapsed}s)
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#E5E5E5' }}>
                      Need live server confirmation? Send pre-filled SMS:{' '}
                      <code style={{ color: '#FFC436', fontWeight: 700 }}>
                        {buildSmsPayload(trackedTrain, exitCode)}
                      </code>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn-amber"
                    style={{ padding: '8px 16px', fontSize: '0.84rem' }}
                    onClick={() => onTriggerSmsRescue(trackedTrain, exitCode)}
                  >
                    <MessageSquareText size={16} />
                    No Internet? Check via SMS
                  </button>
                </div>
              )}

              {/* Train + Entry/Exit + Condition Inputs */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                  gap: '12px',
                }}
              >
                <div className="field-box">
                  <label className="field-label">
                    <TrainFront size={13} /> Train Number
                  </label>
                  <select
                    className="field-select"
                    value={trackedTrain.number}
                    onChange={(e) => onSelectTrain(e.target.value)}
                  >
                    {LIVE_TRAINS.map((t) => (
                      <option key={t.number} value={t.number}>
                        {t.number} — {t.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field-box">
                  <label className="field-label">Entry Station</label>
                  <select
                    className="field-select"
                    value={entryCode}
                    onChange={(e) => setEntryCode(e.target.value)}
                  >
                    {trackedTrain.route.map((st) => (
                      <option key={st.code} value={st.code}>
                        {st.name} ({st.code})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field-box">
                  <label className="field-label">Exit Station</label>
                  <select
                    className="field-select"
                    value={exitCode}
                    onChange={(e) => setExitCode(e.target.value)}
                  >
                    {trackedTrain.route.map((st) => (
                      <option key={st.code} value={st.code}>
                        {st.name} ({st.code})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field-box">
                  <label className="field-label">Route Condition (ML Tag)</label>
                  <select
                    className="field-select"
                    value={conditionId}
                    onChange={(e) => onChangeConditionId(e.target.value)}
                  >
                    {WEATHER_CONDITIONS.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Live Telemetry + ML Delay Prediction Banner */}
              <div
                style={{
                  backgroundColor: '#FFC436',
                  border: '2px solid #111111',
                  borderRadius: '18px',
                  padding: '18px 22px',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
                  gap: '16px',
                }}
              >
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase' }}>
                    {networkMode === 'offline' ? 'Estimated Position (Anchor + Speed)' : 'Current Anchor Station'}
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 700 }}>
                    {trackedTrain.currentStationName}
                  </div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 600 }}>
                    PF {trackedTrain.platform} • Next: {trackedTrain.nextStationName}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase' }}>
                    Smart Speed (6–7d Avg: {trackedTrain.avg7DaySpeedKmph})
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '1.22rem',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    <Gauge size={18} /> {mlEstimate.effectiveSpeedKmph} km/h
                  </div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 600 }}>
                    Condition: {mlEstimate.conditionLabel}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase' }}>
                    ML Delay &amp; Train-Ahead Impact
                  </div>
                  <div style={{ marginTop: '4px', display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                    <span className="badge badge-dark">
                      <Cpu size={12} /> +{mlEstimate.mlPredictedDelay}m Est. Delay
                    </span>
                  </div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 600, marginTop: '4px' }}>
                    Includes +{mlEstimate.leadingDelayImpact}m from {trackedTrain.leadingTrain.number} ahead
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase' }}>
                    ETA to {exitCode}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '1.22rem',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    <Clock size={18} /> {mlEstimate.remainingMinutes} mins
                  </div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 600 }}>
                    {mlEstimate.remainingToExitKm} km left • {mlEstimate.crossingConfidencePct}% ML confidence
                  </div>
                </div>
              </div>

              {/* Journey Progress Bar */}
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  border: '2px solid #111111',
                  borderRadius: '14px',
                  padding: '14px 18px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    marginBottom: '8px',
                  }}
                >
                  <span>
                    {trackedTrain.fromName} ({trackedTrain.from})
                  </span>
                  <span>
                    {mlEstimate.estimatedDistanceKm} / {trackedTrain.totalDistanceKm} km ({progressPct}%)
                  </span>
                  <span>
                    {trackedTrain.toName} ({trackedTrain.to})
                  </span>
                </div>
                <div
                  style={{
                    height: '14px',
                    backgroundColor: '#FFF9E6',
                    border: '2px solid #111111',
                    borderRadius: '9999px',
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      width: `${progressPct}%`,
                      height: '100%',
                      backgroundColor: '#111111',
                      transition: 'width 0.35s ease',
                    }}
                  />
                </div>
              </div>

              {/* Station-by-Station Route Timeline */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {trackedTrain.route.map((stop) => {
                  const isCurrent = stop.state === 'current';
                  const isDeparted = stop.state === 'departed';
                  const isExit = stop.code === exitCode;
                  return (
                    <div
                      key={stop.code}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '32px 1.6fr 1fr 1fr 90px',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '12px 16px',
                        borderRadius: '14px',
                        border: isCurrent
                          ? '2.5px solid #111111'
                          : isExit
                          ? '2px dashed #111111'
                          : '1.5px solid #D4D4D4',
                        backgroundColor: isCurrent ? '#FFF9E6' : '#FFFFFF',
                      }}
                      className="timeline-row"
                    >
                      <div style={{ display: 'flex', justifyContent: 'center' }}>
                        {isCurrent ? (
                          <Navigation size={18} fill="#FFC436" stroke="#111111" />
                        ) : (
                          <span
                            style={{
                              width: '12px',
                              height: '12px',
                              borderRadius: '50%',
                              border: '2px solid #111111',
                              backgroundColor: isDeparted ? '#111111' : '#FFFFFF',
                              display: 'inline-block',
                            }}
                          />
                        )}
                      </div>

                      <div>
                        <strong style={{ fontFamily: 'var(--font-display)' }}>{stop.name}</strong>{' '}
                        <span
                          style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.78rem',
                            color: '#525252',
                          }}
                        >
                          ({stop.code})
                        </span>
                        {isExit && (
                          <span className="badge badge-amber" style={{ marginLeft: '8px', fontSize: '0.68rem' }}>
                            EXIT
                          </span>
                        )}
                      </div>

                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.84rem' }}>
                        Arr: <strong>{stop.arr}</strong>
                      </div>

                      <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.84rem' }}>
                        Dep: <strong>{stop.dep}</strong>
                      </div>

                      <div style={{ textAlign: 'right' }}>
                        <span className="badge" style={{ backgroundColor: '#FFFFFF' }}>
                          PF {stop.platform}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================= BOOK TICKET TAB ================= */}
          {activeTab === 'book' && (
            <div>
              <form
                onSubmit={handleSearchTrains}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1.2fr auto 1.2fr 1fr 1fr 1fr',
                  gap: '12px',
                  alignItems: 'center',
                }}
                className="booking-grid"
              >
                <div className="field-box">
                  <label className="field-label">From</label>
                  <select
                    className="field-select"
                    value={fromStation}
                    onChange={(e) => setFromStation(e.target.value)}
                  >
                    {STATIONS.map((st) => (
                      <option key={st.code} value={st.code}>
                        {st.name} ({st.code})
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={handleSwap}
                  title="Swap Stations"
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '50%',
                    border: '2px solid #111111',
                    backgroundColor: '#FFC436',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    justifySelf: 'center',
                    boxShadow: 'var(--shadow-ink-sm)',
                  }}
                >
                  <ArrowLeftRight size={17} />
                </button>

                <div className="field-box">
                  <label className="field-label">To</label>
                  <select
                    className="field-select"
                    value={toStation}
                    onChange={(e) => setToStation(e.target.value)}
                  >
                    {STATIONS.map((st) => (
                      <option key={st.code} value={st.code}>
                        {st.name} ({st.code})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field-box">
                  <label className="field-label">Date</label>
                  <input
                    type="date"
                    className="field-input"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                  />
                </div>

                <div className="field-box">
                  <label className="field-label">Class</label>
                  <select
                    className="field-select"
                    value={travelClass}
                    onChange={(e) => setTravelClass(e.target.value)}
                  >
                    {TRAVEL_CLASSES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field-box">
                  <label className="field-label">Category</label>
                  <select
                    className="field-select"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    {QUOTA_CATEGORIES.map((q) => (
                      <option key={q} value={q}>
                        {q}
                      </option>
                    ))}
                  </select>
                </div>
              </form>

              <div
                style={{
                  marginTop: '18px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '12px',
                }}
              >
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <span className="badge badge-amber">Flexible with Date</span>
                  <span className="badge" style={{ backgroundColor: '#FFFFFF' }}>
                    Divyangjan Concession
                  </span>
                  <span className="badge" style={{ backgroundColor: '#FFFFFF' }}>
                    Train with Available Berth
                  </span>
                </div>

                <button className="btn-amber" onClick={handleSearchTrains}>
                  <Search size={17} />
                  Search Trains
                </button>
              </div>

              {bookedNotice && (
                <div
                  style={{
                    marginTop: '16px',
                    padding: '12px 16px',
                    backgroundColor: '#E8F8EE',
                    border: '2px solid #111111',
                    borderRadius: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontWeight: 600,
                  }}
                >
                  <CheckCircle2 size={18} color="#0D6E35" />
                  <span>{bookedNotice}</span>
                </div>
              )}

              {searchTriggered && (
                <div style={{ marginTop: '22px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontFamily: 'var(--font-display)',
                      fontWeight: 700,
                    }}
                  >
                    <span>
                      Available Trains ({fromStation} → {toStation}) • {travelDate}
                    </span>
                    <span className="badge badge-dark">{LIVE_TRAINS.length} Trains Found</span>
                  </div>

                  {LIVE_TRAINS.map((train) => (
                    <div
                      key={train.number}
                      style={{
                        border: '2px solid #111111',
                        borderRadius: '16px',
                        padding: '16px 20px',
                        backgroundColor: '#FFFDF7',
                        display: 'flex',
                        flexWrap: 'wrap',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '16px',
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <span className="badge badge-dark">{train.number}</span>
                          <strong style={{ fontFamily: 'var(--font-display)', fontSize: '1.08rem' }}>
                            {train.name}
                          </strong>
                          <span
                            className={`badge ${
                              train.delayMins === 0 ? 'badge-ontime' : 'badge-delay'
                            }`}
                          >
                            {train.status}
                          </span>
                        </div>
                        <div
                          style={{
                            marginTop: '6px',
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.84rem',
                            color: '#404040',
                          }}
                        >
                          {train.departure} ({train.from}) ─── {train.duration} ─── {train.arrival} ({train.to})
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                        {train.classes.map((cls) => (
                          <button
                            key={cls.code}
                            onClick={() =>
                              setBookedNotice(
                                `Reservation draft created for ${train.number} ${train.name} (${cls.code} • ₹${cls.price}) on ${travelDate}.`
                              )
                            }
                            style={{
                              border: '2px solid #111111',
                              borderRadius: '12px',
                              padding: '8px 12px',
                              backgroundColor: cls.available > 0 ? '#FFFFFF' : '#F3F4F6',
                              cursor: 'pointer',
                              textAlign: 'left',
                            }}
                          >
                            <div style={{ fontWeight: 700, fontSize: '0.85rem' }}>
                              {cls.code} • ₹{cls.price}
                            </div>
                            <div
                              style={{
                                fontSize: '0.74rem',
                                fontWeight: 700,
                                color: cls.available > 0 ? '#0D6E35' : '#9A4D00',
                              }}
                            >
                              {cls.status}
                            </div>
                          </button>
                        ))}
                        <button
                          className="btn-ink"
                          style={{ padding: '9px 14px', fontSize: '0.82rem' }}
                          onClick={() => {
                            onSelectTrain(train.number);
                            onTabChange('status');
                          }}
                        >
                          Track Live
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ================= PNR STATUS TAB ================= */}
          {activeTab === 'pnr' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <form
                onSubmit={handlePnrLookup}
                style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'stretch' }}
              >
                <div className="field-box" style={{ flex: '1 1 280px' }}>
                  <label className="field-label">10-Digit PNR Number</label>
                  <input
                    type="text"
                    maxLength={10}
                    className="field-input"
                    placeholder="Enter PNR e.g. 4521890341"
                    value={pnrInput}
                    onChange={(e) => setPnrInput(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn-amber">
                  <FileSearch size={17} />
                  Check PNR Status
                </button>
              </form>

              <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#525252' }}>
                  Sample PNRs:
                </span>
                {Object.keys(PNR_RECORDS).map((sample) => (
                  <button
                    key={sample}
                    type="button"
                    className="btn-outline"
                    style={{ padding: '4px 12px', fontSize: '0.78rem', fontFamily: 'var(--font-mono)' }}
                    onClick={() => {
                      setPnrInput(sample);
                      setPnrResult(PNR_RECORDS[sample]);
                      setPnrError('');
                    }}
                  >
                    {sample}
                  </button>
                ))}
              </div>

              {pnrError && (
                <div
                  style={{
                    padding: '12px 16px',
                    backgroundColor: '#FFF0D6',
                    border: '2px solid #111111',
                    borderRadius: '14px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontWeight: 600,
                  }}
                >
                  <AlertTriangle size={18} color="#9A4D00" />
                  <span>{pnrError}</span>
                </div>
              )}

              {pnrResult && (
                <div
                  style={{
                    border: '2px solid #111111',
                    borderRadius: '16px',
                    padding: '18px 20px',
                    backgroundColor: '#FFFDF7',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '12px',
                      paddingBottom: '12px',
                      borderBottom: '2px dashed #D4D4D4',
                    }}
                  >
                    <div>
                      <span className="badge badge-dark">PNR {pnrResult.pnr}</span>
                      <h3 style={{ fontFamily: 'var(--font-display)', marginTop: '6px' }}>
                        {pnrResult.trainNumber} — {pnrResult.trainName}
                      </h3>
                      <p style={{ fontSize: '0.88rem', color: '#404040' }}>
                        {pnrResult.from} → {pnrResult.to} • {pnrResult.date} • Class {pnrResult.classCode}
                      </p>
                    </div>
                    <span className="badge badge-ontime" style={{ alignSelf: 'flex-start' }}>
                      {pnrResult.chartStatus}
                    </span>
                  </div>

                  <div style={{ marginTop: '14px', display: 'grid', gap: '10px' }}>
                    {pnrResult.passengers.map((p) => (
                      <div
                        key={p.id}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          flexWrap: 'wrap',
                          gap: '10px',
                          padding: '10px 14px',
                          backgroundColor: '#FFFFFF',
                          border: '1.5px solid #111111',
                          borderRadius: '12px',
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.84rem',
                        }}
                      >
                        <strong>Passenger #{p.id}</strong>
                        <span>Booking: {p.bookingStatus}</span>
                        <span className="badge badge-ontime">Current: {p.currentStatus}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ================= VACANCY TAB ================= */}
          {activeTab === 'vacancy' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
                <div className="field-box" style={{ flex: '1 1 300px' }}>
                  <label className="field-label">Select Train for Chart Vacancy</label>
                  <select
                    className="field-select"
                    value={vacancyTrain}
                    onChange={(e) => setVacancyTrain(e.target.value)}
                  >
                    {LIVE_TRAINS.map((t) => (
                      <option key={t.number} value={t.number}>
                        {t.number} — {t.name} ({t.from} → {t.to})
                      </option>
                    ))}
                  </select>
                </div>
                <span className="badge badge-amber" style={{ padding: '10px 16px' }}>
                  Real-Time Coach Inventory
                </span>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '14px',
                }}
              >
                {vacancyTrainObj.classes.map((cls) => (
                  <div
                    key={cls.code}
                    style={{
                      border: '2px solid #111111',
                      borderRadius: '16px',
                      padding: '16px',
                      backgroundColor: '#FFFDF7',
                      boxShadow: 'var(--shadow-ink-sm)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="badge badge-dark">{cls.code}</span>
                      <span
                        className={`badge ${cls.available > 0 ? 'badge-ontime' : 'badge-delay'}`}
                      >
                        {cls.status}
                      </span>
                    </div>
                    <div
                      style={{
                        marginTop: '12px',
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.45rem',
                        fontWeight: 700,
                      }}
                    >
                      {cls.available > 0 ? `${cls.available} Berths Open` : 'Waitlist Active'}
                    </div>
                    <div style={{ fontSize: '0.84rem', color: '#525252', marginTop: '4px' }}>
                      Base Fare: ₹{cls.price} • Dynamic Charting
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .booking-grid {
            grid-template-columns: 1fr !important;
          }
          .workspace-tabs {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .timeline-row {
            grid-template-columns: 28px 1fr 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
