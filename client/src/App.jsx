import { useState, useEffect } from 'react';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';

export default function App() {
  const [showOnboarding, setShowOnboarding] = useState(true);

  useEffect(() => {
    if (localStorage.getItem('safenet-onboarding')) {
      setShowOnboarding(false);
    }
  }, []);

  const handleComplete = () => {
    localStorage.setItem('safenet-onboarding', 'true');
    setShowOnboarding(false);
  };

  if (showOnboarding) return <Onboarding onComplete={handleComplete} />;
  return <Dashboard />;
}
