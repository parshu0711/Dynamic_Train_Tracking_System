import React, { useState } from 'react';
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
} from 'lucide-react';
import {
  STATIONS,
  TRAVEL_CLASSES,
  QUOTA_CATEGORIES,
  LIVE_TRAINS,
  PNR_RECORDS,
} from '../data/railwayData';

const TABS = [
  { id: 'book', label: 'Book Ticket', icon: Ticket },
  { id: 'pnr', label: 'PNR Status', icon: FileSearch },
  { id: 'vacancy', label: 'Vacancy', icon: Armchair },
  { id: 'status', label: 'Train Status', icon: MapPin },
];

export default function WorkspaceCard({ activeTab, onTabChange, selectedTrainNumber, onSelectTrain }) {
  // Book Ticket State (defaults inspired by Picture 1: Vellore -> Chennai)
  const [fromStation, setFromStation] = useState('VLR');
  const [toStation, setToStation] = useState('MAS');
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
  const [vacancyTrain, setVacancyTrain] = useState('12007');

  // Active Tracked Train
  const trackedTrain =
    LIVE_TRAINS.find((t) => t.number === selectedTrainNumber) || LIVE_TRAINS[0];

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

  const progressPct = Math.round(
    (trackedTrain.distanceCoveredKm / trackedTrain.totalDistanceKm) * 100
  );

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
        {/* Tab Bar (Picture 1 layout, Picture 2 high-contrast styling) */}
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
                {/* From */}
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

                {/* Swap */}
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

                {/* To */}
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

                {/* Date */}
                <div className="field-box">
                  <label className="field-label">Date</label>
                  <input
                    type="date"
                    className="field-input"
                    value={travelDate}
                    onChange={(e) => setTravelDate(e.target.value)}
                  />
                </div>

                {/* Class */}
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

                {/* Category */}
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

              {/* Search Results List */}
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

          {/* ================= TRAIN STATUS (DYNAMIC TRACKING) TAB ================= */}
          {activeTab === 'status' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Train Selector Bar */}
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
                <div className="field-box" style={{ flex: '1 1 320px' }}>
                  <label className="field-label">
                    <TrainFront size={13} /> Select Active Train to Track
                  </label>
                  <select
                    className="field-select"
                    value={trackedTrain.number}
                    onChange={(e) => onSelectTrain(e.target.value)}
                  >
                    {LIVE_TRAINS.map((t) => (
                      <option key={t.number} value={t.number}>
                        {t.number} — {t.name} ({t.from} → {t.to})
                      </option>
                    ))}
                  </select>
                </div>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {LIVE_TRAINS.map((t) => (
                    <button
                      key={t.number}
                      type="button"
                      onClick={() => onSelectTrain(t.number)}
                      className={t.number === trackedTrain.number ? 'btn-ink' : 'btn-outline'}
                      style={{ padding: '8px 14px', fontSize: '0.8rem', fontFamily: 'var(--font-mono)' }}
                    >
                      #{t.number}
                    </button>
                  ))}
                </div>
              </div>

              {/* Live Telemetry Banner */}
              <div
                style={{
                  backgroundColor: '#FFC436',
                  border: '2px solid #111111',
                  borderRadius: '18px',
                  padding: '18px 22px',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                  gap: '16px',
                }}
              >
                <div>
                  <div style={{ fontSize: '0.74rem', fontWeight: 700, textTransform: 'uppercase' }}>
                    Current Location
                  </div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 700 }}>
                    {trackedTrain.currentStationName}
                  </div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>
                    Platform {trackedTrain.platform} • Updated {trackedTrain.lastUpdated}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.74rem', fontWeight: 700, textTransform: 'uppercase' }}>
                    Live Speed
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '1.25rem',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                    }}
                  >
                    <Gauge size={19} /> {trackedTrain.speedKmph} km/h
                  </div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600 }}>
                    Next: {trackedTrain.nextStationName}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.74rem', fontWeight: 700, textTransform: 'uppercase' }}>
                    Punctuality
                  </div>
                  <div style={{ marginTop: '4px' }}>
                    <span
                      className={`badge ${
                        trackedTrain.delayMins === 0 ? 'badge-ontime' : 'badge-delay'
                      }`}
                    >
                      <Clock size={13} /> {trackedTrain.status}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, marginTop: '4px' }}>
                    {trackedTrain.distanceCoveredKm} / {trackedTrain.totalDistanceKm} km ({progressPct}%)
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
                  <span>{trackedTrain.fromName} ({trackedTrain.from})</span>
                  <span>{progressPct}% Completed</span>
                  <span>{trackedTrain.toName} ({trackedTrain.to})</span>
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
                      transition: 'width 0.4s ease',
                    }}
                  />
                </div>
              </div>

              {/* Station-by-Station Route Timeline */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {trackedTrain.route.map((stop) => {
                  const isCurrent = stop.state === 'current';
                  const isDeparted = stop.state === 'departed';
                  return (
                    <div
                      key={stop.code}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '32px 1.6fr 1fr 1fr 80px',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '12px 16px',
                        borderRadius: '14px',
                        border: isCurrent ? '2.5px solid #111111' : '1.5px solid #D4D4D4',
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
