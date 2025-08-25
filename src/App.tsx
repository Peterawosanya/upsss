import React from 'react';
import { useState } from 'react';
import Header from './components/Header';
import MainContent from './components/MainContent';
import Footer from './components/Footer';

function App() {
  const [showResults, setShowResults] = useState(false);
  const [trackingNumber, setTrackingNumber] = useState('');

  const handleTrack = (inputNumber: string) => {
    setTrackingNumber(inputNumber);
    if (inputNumber.trim() === '1Z999AA237811093') {
      setShowResults(true);
    } else {
      setShowResults(false);
      alert('Only the tracking number 1Z999AA237811093 is supported.');
    }
  };

  const handleBackToTracking = () => {
    setShowResults(false);
    setTrackingNumber('');
  };

  return (
    <div className="min-h-screen bg-white">
      <Header onBackToTracking={showResults ? handleBackToTracking : undefined} />
  <MainContent showResults={showResults} onTrack={handleTrack} trackingNumber={trackingNumber} />
      <Footer />
    </div>
  );
}

export default App;