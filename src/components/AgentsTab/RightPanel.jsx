import React from "react";

const RightPanel = () => {
  return (
   <>
     {/* Right Panel */}
      <div className=" space-y-4">
        <div className="bg-white shadow rounded-xl p-4 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white text-sm font-semibold">
                SD
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
              </div>
              <div>
                <p className="font-medium text-gray-900">Shree Digirush</p>
                <p className="text-sm text-gray-500">Product Expert</p>
                <p className="text-sm text-gray-400">shree.digirush@gmail.com</p>
              </div>
            </div>
            <button type="button" className="text-gray-500 hover:text-gray-700">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m9 6 6 6-6 6" />
              </svg>
            </button>
          </div>
          <hr className="border-gray-200" />
          <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
            <div><span className="font-semibold">Chat limit:</span> 6 concurrent chats</div>
            <div><span className="font-semibold">Login status:</span> Accepting chats</div>
            <div className="col-span-2 flex items-center space-x-2">
              <span className="text-gray-600 font-semibold">Last seen:</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 16v4m6-4v4m-8 0h10M3 5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z" />
              </svg>
              <span>Just now</span>
            </div>
          </div>
        </div>

        <div className="bg-white shadow rounded-xl p-4">
          <div className="flex items-center justify-between">
            <h5 className="text-sm font-semibold text-gray-700">Groups (1)</h5>
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m9 6 6 6-6 6" />
            </svg>
          </div>
          <div className="flex items-center mt-3 space-x-3">
            <div className="w-6 h-6 bg-purple-500 rounded-lg flex items-center justify-center text-xs font-bold text-white">G</div>
            <span className="text-sm text-gray-700">General</span>
          </div>
        </div>

        <div className="bg-white shadow rounded-xl p-4">
          <div className="flex items-center justify-between">
            <h5 className="text-sm font-semibold text-gray-700">Working hours</h5>
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m9 6 6 6-6 6" />
            </svg>
          </div>
          <div className="flex justify-between items-start mt-4 space-x-4">
            <div className="flex items-center space-x-3">
              <img src="//cdn.livechat-static.com/webapp/img/common/clock.svg" className="w-6 h-6" />
              <span className="text-sm text-gray-600"><strong>Set working hours</strong> to better manage staffing.</span>
            </div>
            <div className="flex space-x-2">
              <button className="bg-gray-100 text-gray-800 text-sm px-3 py-1 rounded hover:bg-gray-200">Learn more</button>
              <button className="bg-blue-600 text-white text-sm px-3 py-1 rounded hover:bg-blue-700">Get feature</button>
            </div>
          </div>
        </div>

        <div className="bg-white shadow rounded-xl p-4">
          <div className="flex items-center justify-between">
            <h5 className="text-sm font-semibold text-gray-700">Performance</h5>
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m9 6 6 6-6 6" />
            </svg>
          </div>

          <dl className="grid grid-cols-1 gap-3 mt-4 text-sm text-gray-600">
            <div className="flex justify-between">
              <dt>Total chats</dt>
              <dd>0</dd>
            </div>
            <div className="flex justify-between">
              <dt>Goals</dt>
              <dd>0</dd>
            </div>
            <div className="flex justify-between">
              <dt>Chat satisfaction</dt>
              <dd>n/a</dd>
            </div>
          </dl>

          <button className="mt-4 bg-blue-600 text-white px-4 py-2 text-sm rounded hover:bg-blue-700">
            View reports
          </button>
        </div>
      </div>
   
   </>
  );
};

export default RightPanel;
