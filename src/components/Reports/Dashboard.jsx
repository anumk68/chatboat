import React from 'react';
import BarChartCard from './BarChartCard';

const Dashboard = () => {
  return (
    <div className="flex flex-col md:flex-row gap-4 p-4">
      {/* Real-time Column */}
      <div className="flex-1">
        <div className="text-sm font-medium text-gray-500 mb-2">Real time</div>
        
        {/* Visitors Block */}
        <div className="bg-white rounded-lg shadow p-4 mb-4">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 rounded-md flex items-center justify-center bg-purple-700 mr-3">
              <svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" height="24" viewBox="0 0 24 24" width="24">
                <path d="M0 0h24v24H0z" fill="none"/>
                <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/>
              </svg>
            </div>
            <h3 className="text-lg font-semibold">Visitors</h3>
          </div>
          <div className="text-center">
            <span className="text-7xl font-bold">1</span>
          </div>
        </div>
        
        {/* Chats Block */}
        <div className="bg-white rounded-lg shadow p-4 mb-4">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 rounded-md flex items-center justify-center bg-blue-500 mr-3">
              <svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" height="24" viewBox="0 0 24 24" width="24">
                <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
                <path d="M0 0h24v24H0z" fill="none"/>
              </svg>
            </div>
            <h3 className="text-lg font-semibold">Chats</h3>
          </div>
          <div className="text-center">
            <span className="text-6xl font-bold">0</span>
          </div>
        </div>
        
        {/* Agents Block */}
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 rounded-md flex items-center justify-center bg-amber-400 mr-3">
              <svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" height="24" viewBox="0 0 24 24" width="24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
                <path d="M0 0h24v24H0z" fill="none"/>
              </svg>
            </div>
            <h3 className="text-lg font-semibold">Agents</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="text-sm text-gray-500">logged in</div>
              <span className="text-6xl font-bold">2</span>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-500">chatting</div>
              <span className="text-6xl font-bold">2</span>
            </div>
          </div>
        </div>
      </div>









      
      
      {/* Last 7 Days Column */}
      <div className="flex-1">
        <div className="text-sm font-medium text-gray-500 mb-2">Last 7 days</div>
        
        {/* Total Chats Block */}
        <div className=" p-4 h-full">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 rounded-md flex items-center justify-center bg-blue-500 mr-3">
              <svg xmlns="http://www.w3.org/2000/svg" fill="#FFFFFF" height="24" viewBox="0 0 24 24" width="24">
                <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
                <path d="M0 0h24v24H0z" fill="none"/>
              </svg>
            </div>
            <h3 className="text-lg font-semibold">Total chats</h3>
          </div>
          
          {/* Chart Placeholder */}
          <div className="  mb-4">
            <p className='text-center text-xl bg-gray-100 p-12'>10</p>
             <BarChartCard/>
          </div>
          
          <div className="grid grid-cols-3 gap-4 mt-16">
            <div className="text-center">
              <div className="text-sm text-gray-500">Queued visitors</div>
              <span className="text-3xl font-bold">0</span>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-500">Goals</div>
              <span className="text-3xl font-bold">0</span>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-500">Visitor satisfaction</div>
              <span className="text-3xl font-bold">100<span className="text-sm">%</span></span>
            </div>
          </div>
        </div>
      </div>



















    </div>
  );
};

export default Dashboard;