import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { SampleList } from './components/SampleList';
import { SampleForm } from './components/SampleForm';
import { AnalysisView } from './components/AnalysisView';
import { AnalyticsDashboard } from './components/AnalyticsDashboard';
import { PreparationView } from './components/PreparationView';
import { SettingsView } from './components/SettingsView';
import { MOCK_SAMPLES } from './constants';
import { Sample } from './types';

function App() {
  const [currentView, setCurrentView] = useState('dashboard');
  const [samples, setSamples] = useState<Sample[]>(MOCK_SAMPLES);
  const [selectedSampleId, setSelectedSampleId] = useState<string | null>(null);

  const handleNavigate = (view: string) => {
    setCurrentView(view);
    if (view !== 'details') {
      setSelectedSampleId(null);
    }
  };

  const handleViewSample = (id: string) => {
    setSelectedSampleId(id);
    setCurrentView('details');
  };

  const handleSaveNewSample = (newSample: Sample) => {
    setSamples(prev => [newSample, ...prev]);
    setCurrentView('samples');
  };

  const handleUpdateSample = (updatedSample: Sample) => {
    setSamples(prev => prev.map(s => s.id === updatedSample.id ? updatedSample : s));
  };

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard samples={samples} onViewSample={handleViewSample} />;
      case 'samples':
        return <SampleList samples={samples} onSelectSample={handleViewSample} />;
      case 'register':
        return <SampleForm onSave={handleSaveNewSample} onCancel={() => handleNavigate('dashboard')} />;
      case 'details':
        const sample = samples.find(s => s.id === selectedSampleId);
        if (!sample) return <div>Sample not found</div>;
        return (
          <AnalysisView 
            sample={sample} 
            onUpdate={handleUpdateSample}
            onBack={() => handleNavigate('samples')}
          />
        );
      case 'analytics':
        return <AnalyticsDashboard samples={samples} />;
      case 'preparation':
        return <PreparationView samples={samples} onUpdateSample={handleUpdateSample} />;
      case 'settings':
        return <SettingsView />;
      default:
        return <Dashboard samples={samples} onViewSample={handleViewSample} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar activeView={currentView} onChangeView={handleNavigate} />
      <main className="ml-64 w-full min-h-screen transition-all">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;