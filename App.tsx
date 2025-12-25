
import React, { useState, useEffect } from 'react';
import { TripOverview } from './components/TripOverview';
import { DayDetail } from './components/DayDetail';
import { TravelPrep } from './components/TravelPrep';
import { TransportMap } from './components/TransportMap';
import { PaymentGuide } from './components/PaymentGuide';

type Screen = 'OVERVIEW' | 'DAY_DETAIL' | 'PREP' | 'MAP' | 'PAYMENT';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>('OVERVIEW');
  const [selectedDayId, setSelectedDayId] = useState<number>(1);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Simple Router based on state
  const renderScreen = () => {
    switch (currentScreen) {
      case 'OVERVIEW':
        return (
          <TripOverview 
            onStartTrip={() => setCurrentScreen('PREP')}
            onDaySelect={(id) => {
              setSelectedDayId(id);
              setCurrentScreen('DAY_DETAIL');
            }}
          />
        );
      case 'DAY_DETAIL':
        return (
          <DayDetail 
            dayId={selectedDayId} 
            onBack={() => setCurrentScreen('OVERVIEW')} 
            onOpenMap={() => setCurrentScreen('MAP')}
          />
        );
      case 'PREP':
        return (
          <TravelPrep 
            onBack={() => setCurrentScreen('OVERVIEW')}
            onOpenPaymentGuide={() => setCurrentScreen('PAYMENT')}
          />
        );
      case 'MAP':
        return <TransportMap onBack={() => setCurrentScreen('DAY_DETAIL')} />;
      case 'PAYMENT':
        return <PaymentGuide onBack={() => setCurrentScreen('PREP')} />;
      default:
        return <TripOverview onStartTrip={() => setCurrentScreen('PREP')} onDaySelect={(id) => { setSelectedDayId(id); setCurrentScreen('DAY_DETAIL'); }} />;
    }
  };

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'dark' : ''}`}>
      <div className="max-w-[480px] mx-auto min-h-screen bg-white dark:bg-background-dark shadow-2xl relative">
        {/* Toggle Theme Helper - Floating for demo */}
        <button 
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="fixed top-4 right-4 z-[9999] bg-white/20 backdrop-blur-md p-2 rounded-full border border-white/30 text-white shadow-xl hover:bg-white/40 transition-all"
        >
          <span className="material-symbols-outlined">{isDarkMode ? 'light_mode' : 'dark_mode'}</span>
        </button>

        {renderScreen()}
      </div>
    </div>
  );
};

export default App;
