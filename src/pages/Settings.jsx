import { useState } from 'react';
import BotConfigForm from '../components/BotConfigForm';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('bot-config');

  // Mock bot configuration - replace with API calls
  const [botConfig, setBotConfig] = useState({
    botName: 'HelpBot',
    welcomeMessage: 'Hello! How can I help you today?',
    responseDelay: 1,
    themeColor: '#6366F1',
    isActive: true,
  });

  const handleConfigSubmit = (updatedConfig) => {
    setBotConfig(updatedConfig);
    // Here you would typically make an API call to save the configuration
    console.log('Configuration saved:', updatedConfig);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Settings</h1>
      
      <div className="flex border-b mb-6">
        <button
          onClick={() => setActiveTab('bot-config')}
          className={`px-4 py-2 font-medium ${activeTab === 'bot-config' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}
        >
          Bot Configuration
        </button>
        <button
          onClick={() => setActiveTab('api-settings')}
          className={`px-4 py-2 font-medium ${activeTab === 'api-settings' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}
        >
          API Settings
        </button>
        <button
          onClick={() => setActiveTab('advanced')}
          className={`px-4 py-2 font-medium ${activeTab === 'advanced' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500'}`}
        >
          Advanced
        </button>
      </div>
      
      {activeTab === 'bot-config' && (
        <BotConfigForm config={botConfig} onSubmit={handleConfigSubmit} />
      )}
      
      {activeTab === 'api-settings' && (
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-4">API Settings</h2>
          <p className="text-gray-600">API configuration options will go here.</p>
        </div>
      )}
      
      {activeTab === 'advanced' && (
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-4">Advanced Settings</h2>
          <p className="text-gray-600">Advanced configuration options will go here.</p>
        </div>
      )}
    </div>
  );
};

export default Settings;