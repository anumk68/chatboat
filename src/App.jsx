// App.jsx
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import Dashboard from './components/Dashboard';
import Tabs from './components/Tabs';
import Chats from './components/Chats';
import Traffic from './components/Engages/Traffics/Traffic';
import Teams from './components/Teams';
import Goals from './components/Engages/Goals';

import Campaigns from './components/Engages/Campaigns';

const App = () => {
  const [active, setActive] = useState('Dashboard');
  const [collapsed, setCollapsed] = useState(false);

  const toggleSidebar = () => setCollapsed(prev => !prev);

  const renderComponent = () => {
    switch (active) {
      case 'Dashboard':
        return <Dashboard />;
      case 'Tabs':
        return <Tabs />;
      case 'Chats':
        return <Chats />;
      case 'Teams':
        return <Teams />;
      case 'Traffic':
        return <Traffic />;
      case 'Goals':
        return <Goals />;
      case 'Campaigns':
        return <Campaigns />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-900 text-white overflow-hidden">
      <Sidebar setActive={setActive} active={active} collapsed={collapsed} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar onToggle={toggleSidebar} />
        <main className="flex-1 px-4 bg-white text-black rounded-2xl shadow-lg overflow-y-auto">
          {renderComponent()}
        </main>
      </div>
    </div>
  );
};

export default App;
