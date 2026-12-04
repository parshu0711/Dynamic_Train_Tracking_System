import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ModeSelector from './components/ModeSelector';
import WorkspaceCard from './components/WorkspaceCard';
import ResilientEnginePanels from './components/ResilientEnginePanels';
import TelemetrySection from './components/TelemetrySection';
import Footer from './components/Footer';
import { AuthModal, AskDishaWidget } from './components/InteractiveModals';
import { NETWORK_ALERTS } from './data/railwayData';

export default function App() {
  const [activeNav, setActiveNav] = useState('home');
  const [activeMode, setActiveMode] = useState('status');
  const [activeTab, setActiveTab] = useState('status');
  const [selectedTrainNumber, setSelectedTrainNumber] = useState('12013');
  const [networkMode, setNetworkMode] = useState('strong');
  const [conditionId, setConditionId] = useState('clear');
  const [smsTriggerCount, setSmsTriggerCount] = useState(0);
  const [smsTargetStation, setSmsTargetStation] = useState('');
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

  const handleSelectMode = (modeId) => {
    setActiveMode(modeId);
    if (['status', 'book', 'pnr', 'vacancy'].includes(modeId)) {
      setActiveTab(modeId);
      document.getElementById('workspace')?.scrollIntoView({ behavior: 'smooth' });
    } else if (modeId === 'ahead') {
      document.getElementById('panel-ahead')?.scrollIntoView({ behavior: 'smooth' });
    } else if (modeId === 'peers') {
      document.getElementById('panel-peers')?.scrollIntoView({ behavior: 'smooth' });
    } else if (modeId === 'ml') {
      document.getElementById('panel-ml')?.scrollIntoView({ behavior: 'smooth' });
    } else if (modeId === 'sms') {
      document.getElementById('panel-sms')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleTrackNow = () => {
    setActiveMode('status');
    setActiveTab('status');
    document.getElementById('workspace')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleTrackTrainFromRadar = (trainNumber) => {
    setSelectedTrainNumber(trainNumber);
    setActiveMode('status');
    setActiveTab('status');
    document.getElementById('workspace')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleTriggerSmsRescue = (train, exitCode) => {
    setSmsTargetStation(exitCode || train.currentStationCode);
    setSmsTriggerCount((c) => c + 1);
    document.getElementById('panel-sms')?.scrollIntoView({ behavior: 'smooth' });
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
          <ModeSelector activeMode={activeMode} onSelectMode={handleSelectMode} />

          <WorkspaceCard
            activeTab={activeTab}
            onTabChange={setActiveTab}
            selectedTrainNumber={selectedTrainNumber}
            onSelectTrain={setSelectedTrainNumber}
            networkMode={networkMode}
            onChangeNetworkMode={setNetworkMode}
            conditionId={conditionId}
            onChangeConditionId={setConditionId}
            onTriggerSmsRescue={handleTriggerSmsRescue}
          />

          <ResilientEnginePanels
            selectedTrainNumber={selectedTrainNumber}
            conditionId={conditionId}
            smsTriggerCount={smsTriggerCount}
            smsTargetStation={smsTargetStation}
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
