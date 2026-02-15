import React, { useState } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import { BotConfig } from './types';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [botConfig, setBotConfig] = useState<BotConfig>({
    email: '',
    entryValue: 10,
    stopWin: 5,
    stopLoss: 3,
    assetType: 'ALL'
  });

  const handleLogin = (credentials: { email: string }) => {
    setBotConfig(prev => ({ ...prev, email: credentials.email }));
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setBotConfig({
        email: '',
        entryValue: 10,
        stopWin: 5,
        stopLoss: 3,
        assetType: 'ALL'
    });
  };

  return (
    <>
      {isAuthenticated ? (
        <Dashboard config={botConfig} onLogout={handleLogout} />
      ) : (
        <Login onLogin={handleLogin} />
      )}
    </>
  );
};

export default App;
