import React, { useState } from 'react';
import {
  Home,
  Zap,
  MessageSquare,
  ChevronDown,
  ChevronUp,
  UsersRound,
  ChartNoAxesColumnIncreasing,
} from 'lucide-react';

const Sidebar = ({ setActive, active, collapsed }) => {
  const [engageOpen, setEngageOpen] = useState(false);
  const [reportsOpen, setReportsOpen] = useState(false);

  return (
    <div
      className={`${
        collapsed ? 'w-24' : 'w-64'
      } bg-black text-white h-full transition-all duration-300 ease-in-out shadow-lg p-4 flex flex-col`}
    >


      
      <div className="mt-10 space-y-2">

          {/* Chats */}
        <button
          onClick={() => setActive('Chats')}
          className={`flex items-center w-full gap-3 px-4 py-2 rounded-md cursor-pointer ${
            active === 'Chats' ? 'bg-white text-black font-semibold' : 'hover:bg-gray-800'
          }`}
        >
          <MessageSquare size={18} />
          {!collapsed && <span>Chats</span>}
        </button>

        {/* Engage Menu */}
        <div>
          <button
            onClick={() => setEngageOpen(!engageOpen)}
            className={`flex items-center justify-between w-full px-4 py-2 rounded-md cursor-pointer ${
              active === 'Zap' ? 'bg-white text-black font-semibold' : 'hover:bg-gray-800'
            }`}
          >
            <div className="flex items-center gap-3">
              <Zap size={18} />
              {!collapsed && <span>Engage</span>}
            </div>
            {!collapsed && (engageOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />)}
          </button>

          {!collapsed && engageOpen && (
            <div className="ml-10 mt-1 space-y-1 text-sm text-gray-300">
              <button
                onClick={() => setActive('Traffic')}
                className={`block w-full text-left px-2 py-1 rounded-md hover:bg-gray-700 cursor-pointer ${
                  active === 'Traffic' ? 'bg-gray-700 text-white' : ''
                }`}
              >
                Traffic
              </button>
              <button
                onClick={() => setActive('Campaigns')}
                className={`block w-full text-left px-2 py-1 rounded-md hover:bg-gray-700 cursor-pointer ${
                  active === 'Campaigns' ? 'bg-gray-700 text-white' : ''
                }`}
              >
                Campaigns
              </button>
              <button
                onClick={() => setActive('Goals')}
                className={`block w-full text-left px-2 py-1 rounded-md hover:bg-gray-700 cursor-pointer ${
                  active === 'Goals' ? 'bg-gray-700 text-white' : ''
                }`}
              >
                Goals
              </button>
            </div>
          )}
        </div>

      
        {/* Teams */}
        <button
          onClick={() => setActive('Teams')}
          className={`flex items-center w-full gap-3 px-4 py-2 rounded-md cursor-pointer ${
            active === 'Teams' ? 'bg-white text-black font-semibold' : 'hover:bg-gray-800'
          }`}
        >
          <UsersRound size={18} />
          {!collapsed && <span>Teams</span>}
        </button>

        {/* Reports Menu */}
        <div>
          <button
            onClick={() => setReportsOpen(!reportsOpen)}
            className={`flex items-center justify-between w-full px-4 py-2 rounded-md cursor-pointer ${
              active === 'Reports' ? 'bg-white text-black font-semibold' : 'hover:bg-gray-800'
            }`}
          >
            <div className="flex items-center gap-3">
              <ChartNoAxesColumnIncreasing size={18} />
              {!collapsed && <span>Reports</span>}
            </div>
            {!collapsed && (reportsOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />)}
          </button>

          {!collapsed && reportsOpen && (
            <div className="ml-10 mt-1 space-y-1 text-sm text-gray-300">
              <button
                onClick={() => setActive('Dashboard')}
                className={`block w-full text-left px-2 py-1 rounded-md hover:bg-gray-700 cursor-pointer ${
                  active === 'Dashboard' ? 'bg-gray-700 text-white' : ''
                }`}
              >
                Dashboard
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
