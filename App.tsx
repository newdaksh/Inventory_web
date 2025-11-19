import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import Dashboard from './pages/Dashboard';
import Billing from './pages/Billing';
import Inventory from './pages/Inventory';
import Reports from './pages/Reports';
import AiAssistant from './pages/AiAssistant';
import Settings from './pages/Settings';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  
  const getTitle = () => {
    switch(location.pathname) {
        case '/billing': return 'Billing';
        case '/inventory': return 'Inventory';
        case '/reports': return 'Reports';
        case '/ai-assistant': return 'AI Assistant';
        case '/settings': return 'Settings';
        default: return 'Dashboard';
    }
  };

  return (
    <div className="flex min-h-screen bg-background-light text-text-primary font-display">
      <Sidebar />
      <div className="flex flex-col flex-1 min-w-0">
        <TopBar title={getTitle()} />
        <main className="flex-1 overflow-y-auto">
            {children}
        </main>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/billing" element={<Billing />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/ai-assistant" element={<AiAssistant />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;