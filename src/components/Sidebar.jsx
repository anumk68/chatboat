import React, { useState } from 'react';
import { Home, Zap, MessageSquare, ChevronDown, ChevronUp, UsersRound } from 'lucide-react';

import Traffic from './Engages/Traffics/Traffic';

const Sidebar = ({ setActive, active, collapsed }) => {
  const [submenuOpen, setSubmenuOpen] = useState(false);

  const toggleSubmenu = () => setSubmenuOpen(prev => !prev);

  return (
    <div
      className={`${
        collapsed ? 'w-24' : 'w-64'
      } bg-black text-white h-full transition-all duration-300 ease-in-out shadow-lg p-4 flex flex-col`}
    >
      <div className="mt-10 space-y-2">
        <button
          onClick={() => setActive('Dashboard')}
          className={`flex items-center w-full gap-3 px-4 py-2 rounded-md cursor-pointer  ${
            active === 'Dashboard' ? 'bg-white text-black font-semibold' : 'hover:bg-gray-800'
          }`}
        >
          <Home size={18} />
          {!collapsed && <span>Dashboard</span>}
        </button>
        
        
        {/* Users submenu */}
        <div>
          <button
            onClick={toggleSubmenu}
            className={`flex items-center justify-between w-full px-4 py-2 rounded-md cursor-pointer  ${
              active === 'Zap' ? 'bg-white text-black font-semibold' : 'hover:bg-gray-800'
            }`}
          >
            <div className="flex items-center gap-3">
               <Zap size={18}/>
              {!collapsed && <span>Engage</span>}
            </div>
            {!collapsed && (submenuOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />)}
          </button>
          {!collapsed && submenuOpen && (
            <div className="ml-10 mt-1 space-y-1 text-sm text-gray-300">
              <button
                onClick={() => setActive('Traffic')}
                className={`block w-full text-left px-2 py-1 rounded-md hover:bg-gray-700 cursor cursor-pointer ${
                  active === 'Zap' ? 'bg-gray-700 text-white' : ''
                }`}
              >
                Traffic
              </button>
              <button
                onClick={() => setActive('Campaigns')}
                className={`block w-full text-left px-2 py-1 rounded-md hover:bg-gray-700 cursor-pointer  ${
                  active === 'Zap' ? 'bg-gray-700 text-white' : ''
                }`}
              >
                Campaigns
              </button>
              <button
                onClick={() => setActive('Goals')}
                className={`block w-full text-left px-2 py-1 rounded-md hover:bg-gray-700 cursor-pointer ${
                  active === 'Zap' ? 'bg-gray-700 text-white' : ''
                }`}
              >
                Goals
              </button>
              
            </div>
          )}
        </div>

        <button
          onClick={() => setActive('Chats')}
          className={`flex items-center w-full gap-3 px-4 py-2 rounded-md cursor-pointer ${
            active === 'Chats' ? 'bg-white text-black font-semibold' : 'hover:bg-gray-800'
          }`}
        >
          <MessageSquare size={18} />
          {!collapsed && <span>Chats</span>}
        </button>


        <button
  onClick={() => setActive('Teams')}
  className={`flex items-center w-full gap-3 px-4 py-2 rounded-md cursor-pointer ${
    active === 'Teams' ? 'bg-white text-black font-semibold' : 'hover:bg-gray-800'
  }`}
>
  <UsersRound size={18} /> {/* 👈 New team/profile icon */}
  {!collapsed && <span>Teams</span>}
</button>

      </div>
    </div>
  );
};

export default Sidebar;
