import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ModeSelector from './components/ModeSelector';
import WorkspaceCard from './components/WorkspaceCard';
import TelemetrySection from './components/TelemetrySection';
import Footer from './components/Footer';
import { AuthModal, AskDishaWidget } from './components/InteractiveModals';
import { NETWORK_ALERTS } from './data/railwayData';

export default function App() {
  const [activeNav, setActiveNav] = useState('home');
  const [activeMode, setActiveMode] = useState('train');
  const [activeTab, setActiveTab] = useState('book');
  const [selectedTrainNumber, setSelectedTrainNumber] = useState('12007');
  const [authMode, setAuthMode] = useState(null);
  const [dishaOpen, setDishaOpen] = useState(false);

  const handleSelectNav = (id) => {
    setActiveNav(id);
    if (id === 'alerts') {
      document.getElementById('alerts')?.scrollIntoView({ behavior: 'smooth' });
    } else if (id === 'contact') {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleTrackNow = () => {
    setActiveTab('status');
    document.getElementById('workspace')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleTrackTrainFromRadar = (trainNumber) => {
    setSelectedTrainNumber(trainNumber);
    setActiveTab('status');
    document.getElementById('workspace')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="page-frame">
      <div className="app-shell">
        <Navbar
          activeNav={activeNav}
          onSelectNav={handleSelectNav}
          alertCount={NETWORK_ALERTS.length}
          onOpenAuth={(mode) => setAuthMode(mode)}
          onOpenDisha={() => setDishaOpen(true)}
        />

        <main>
          <HeroSection onTrackNow={handleTrackNow} />
          <ModeSelector activeMode={activeMode} onSelectMode={setActiveMode} />

          {activeMode !== 'train' && (
            <div
              style={{
                maxWidth: '1160px',
                margin: '20px auto 0',
                padding: '0 24px',
              }}
            >
              <div
                style={{
                  backgroundColor: '#FFF9E6',
                  border: '2px solid #111111',
                  borderRadius: '14px',
                  padding: '10px 16px',
                  fontSize: '0.86rem',
                  fontWeight: 600,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '8px',
                }}
              >
                <span>
                  Viewing <strong>{activeMode.toUpperCase()}</strong> transit connector — Railway
                  booking &amp; live tracking remain active below.
                </span>
                <button
                  className="btn-ink"
                  style={{ padding: '5px 12px', fontSize: '0.78rem' }}
                  onClick={() => setActiveMode('train')}
                >
                  Switch to Train
                </button>
              </div>
            </div>
          )}

          <WorkspaceCard
            activeTab={activeTab}
            onTabChange={setActiveTab}
            selectedTrainNumber={selectedTrainNumber}
            onSelectTrain={setSelectedTrainNumber}
          />

          <TelemetrySection onTrackTrain={handleTrackTrainFromRadar} />
        </main>

        <Footer />
      </div>

      <AuthModal mode={authMode} onClose={() => setAuthMode(null)} />
      <AskDishaWidget open={dishaOpen} onToggle={() => setDishaOpen((v) => !v)} />
    </div>
  );
}
