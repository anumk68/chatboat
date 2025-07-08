import React from 'react';


const Goals = () => {
    return (
     

<>

 <div className="min-h-screen bg-gray-50 p-4 md:p-6">
      {/* Header Section */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <button 
            className="p-2 rounded-md text-gray-600 hover:bg-gray-100"
            aria-label="Toggle navigation"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width="20" height="20">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 4v16M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"></path>
            </svg>
          </button>
          <h4 className="text-lg font-semibold text-gray-800">Goals</h4>
        </div>
        <a href="/engage/goals/create">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
            New goal
          </button>
        </a>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Visitors Card */}
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h5 className="text-xs font-medium text-gray-500">Visitors</h5>
              <h5 className="text-xs font-medium text-gray-400">(last 7 days)</h5>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width="24" height="24" className="text-blue-500">
              <path stroke="currentcolor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 7a4 4 0 1 0 8 0 4 4 0 0 0-8 0M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2M16 3.13a4 4 0 0 1 0 7.75M21 21v-2a4 4 0 0 0-3-3.85"></path>
            </svg>
          </div>
          <div className="flex items-end">
            <h1 className="text-3xl font-bold text-gray-800">22</h1>
            <h4 className="ml-2 text-sm font-medium text-green-500">+22</h4>
          </div>
        </div>

        {/* Chats Card */}
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h5 className="text-xs font-medium text-gray-500">Chats</h5>
              <h5 className="text-xs font-medium text-gray-400">(last 7 days)</h5>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width="24" height="24" className="text-blue-500">
              <path stroke="currentcolor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 15v2a1 1 0 0 1-1 1H6l-3 3V11a1 1 0 0 1 1-1h2m15 4l-3-3h-7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1z"></path>
            </svg>
          </div>
          <div className="flex items-end">
            <h1 className="text-3xl font-bold text-gray-800">10</h1>
            <h4 className="ml-2 text-sm font-medium text-green-500">+10</h4>
          </div>
        </div>

        {/* Goals Card */}
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h5 className="text-xs font-medium text-gray-500">Goals</h5>
              <h5 className="text-xs font-medium text-gray-400">(last 7 days)</h5>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width="24" height="24" className="text-blue-500">
              <path stroke="currentcolor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m14.75 10-3 3m3-3V7l3-3v3h3l-3 3zm-3-2a5 5 0 1 0 5 5m-4-8.945A9 9 0 1 0 20.691 12m-9.941 1a1 1 0 1 0 2 0 1 1 0 0 0-2 0"></path>
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-800">0</h1>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Measure chat effectiveness</h3>
        <p className="text-gray-600 mb-4">
          See how many chats turn into leads, sales or resolved cases. 
          <a 
            href="https://www.livechat.com/help/goals-set-up-and-use/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline ml-1"
          >
            Learn more
          </a> about Goals
        </p>
        <a href="/engage/goals/create">
          <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width="20" height="20" className="mr-2">
              <path stroke="currentcolor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14m-7-7v14"></path>
            </svg>
            <span>Create goal</span>
          </button>
        </a>
      </div>
    </div>

</>
    )
    }
export default Goals;
