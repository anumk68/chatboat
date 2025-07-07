import React from 'react';

const Chats = () => {
  return (



 <section className="flex-1 flex  h-full text-sm text-gray-800  overflow-hidden">
      {/* Left Chat List Panel */}
      <div className="w-1/4 border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center">
          <h3 className="text-gray-800 font-semibold text-lg">Chats</h3>
          <button className="text-gray-500 hover:text-gray-700 cursor-pointer">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
          </button>
        </div>
        <div className="p-4 border-b border-gray-200 flex justify-between items-center text-sm text-gray-600">
          <span className="font-medium cursor-pointer">My chats (1)</span>
          <div className="flex items-center cursor-pointer">
            <span>Newest</span>
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          {/* Chat Item */}
          <div className="flex items-center p-4 border-b border-gray-200 bg-blue-50">
            <img src="https://placehold.co/40x40/cccccc/ffffff?text=EC" alt="Example Customer" className="w-10 h-10 rounded-full mr-3" />
            <div>
              <p className="font-semibold text-gray-800">Example Customer</p>
              <p className="text-sm text-gray-600">Hi there! 👋 How can I help you today?</p>
            </div>
          </div>
          {/* More chat items can be added here */}
        </div>
      </div>

      {/* Central Chat Conversation Panel */}
      <div className="w-2/4 flex flex-col">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center">
          <h3 className="text-gray-800 font-semibold text-lg">Sample chat</h3>
          <div className="flex items-center space-x-3">
            <button className="text-gray-500 hover:text-gray-700 cursor-pointer">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z"></path></svg>
            </button>
            <button className="text-gray-500 hover:text-gray-700  cursor-pointer">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
            </button>
            <button className="text-gray-500 hover:text-gray-700 cursor-pointer">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
          </div>
        </div>

        <div className="flex-1 p-6 overflow-y-auto">
          {/* Sample Chat Message */}
          <div className="bg-blue-100 border border-blue-200 text-blue-800 p-3 rounded-lg flex items-start mb-6">
            <span className="text-xl mr-2">💡</span>
            <div>
              <p className="text-sm">This sample chat is your space to explore core chatting features and practice before engaging with real customers. 👋</p>
            </div>
            <button className="ml-auto bg-blue-200 text-blue-800 px-3 py-1 rounded-full text-xs font-medium hover:bg-blue-300 cursor-pointer">
              Take a tour
            </button>
          </div>

          {/* Chat Bubbles */}
          <div className="flex items-start mb-4">
            <img src="https://placehold.co/32x32/cccccc/ffffff?text=EC" alt="Example Customer" className="w-8 h-8 rounded-full mr-2" />
            <div className=" text-gray-800 p-3 rounded-lg shadow-sm max-w-[70%]">
              <p className="font-semibold text-sm mb-1">Example Customer</p>
              <p className="text-sm">Hi! Do you have the blue jacket in size M?</p>
            </div>
          </div>

          <div className="flex justify-end mb-4">
            <div className="bg-blue-600 text-white p-3 rounded-lg shadow-sm max-w-[70%] relative">
              <p className="text-sm">Let me check for you! One moment, please. <span className="text-xs absolute -bottom-1 -right-1">💬</span></p>
            </div>
          </div>

          <div className="flex justify-end mb-4">
            <div className="bg-blue-600 text-white p-3 rounded-lg shadow-sm max-w-[70%] relative">
              <p className="text-sm">Would you like me to help you with something else?</p>
            </div>
          </div>

          <div className="flex justify-end mb-4">
            <div className="bg-blue-600 text-white p-3 rounded-lg shadow-sm max-w-[70%] relative">
              <p className="text-sm">Hi there! 👋 How can I help you today?</p>
            </div>
          </div>

          <div className="flex justify-end mb-4">
            <div className="bg-blue-600 text-white p-3 rounded-lg shadow-sm max-w-[70%] relative">
              <p className="text-sm">Hi there! 👋 How can I help you today?</p>
            </div>
          </div>

        </div>

        {/* Chat Input Area */}
        <div className="p-4 border-t border-gray-200 ">
          <div className="relative mb-2">
            <input
              type="text"
              placeholder="ctrl+K for quick actions"
              className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-1 focus:ring-blue-500 text-gray-800 text-sm"
            />
          </div>
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <button className="flex items-center text-gray-600 hover:text-gray-800 px-3 py-1 rounded-full  text-sm font-medium cursor-pointer" >
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.585l7.071 7.071c.39.39.39 1.023 0 1.414l-4.586 4.586a1 1 0 01-1.414 0l-7.071-7.071A2 2 0 013 7V5c0-1.1.9-2 2-2h2zm0 0l-2 2m2-2l2 2"></path></svg>
                Message
                <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </button>
              <button className="text-gray-600 hover:text-gray-800 cursor-pointer">#</button>
              <button className="text-gray-600 hover:text-gray-800 cursor-pointer">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13.5"></path></svg>
              </button>
              <button className="text-gray-600 hover:text-gray-800 cursor-pointer">...</button>
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm font-medium cursor-pointer">
              Send
            </button>
          </div>
          <div className="flex items-center space-x-2 mt-3 text-sm">
            <button className="flex items-center text-gray-600 hover:text-gray-800 cursor-pointer">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              Add tag
            </button>
            <span className="bg-gray-200 text-gray-700 px-2 py-1 rounded-full text-xs">support</span>
            <span className="bg-gray-200 text-gray-700 px-2 py-1 rounded-full text-xs">sales</span>
          </div>
        </div>
      </div>

      {/* Right Details Panel */}
      <div className="w-1/4 border-l border-gray-200  flex flex-col">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center">
          <div className="w-7 h-7  rounded-full"></div> {/* Placeholder for avatar */}
          <button className="text-gray-500 hover:text-gray-700 cursor-pointer">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>
        <div className="p-4 border-b border-gray-200 cursor-pointer">
          <p className="font-semibold text-gray-800">Example Customer</p>
          <p className="text-sm text-gray-600">customer@mail.com</p>
          <div className="w-full h-32  rounded-lg mt-4 flex items-center justify-center text-gray-500 text-sm">
            {/* Placeholder for map */}
            Map Placeholder
          </div>
          <a href="#" className="text-blue-600 text-sm mt-2 block cursor-pointer">View larger map</a>
        </div>

        <div className="p-4 border-b border-gray-200">
          <div className="flex justify-between items-center mb-2">
            <h4 className="font-semibold text-gray-800">Additional info</h4>
            <svg className="w-4 h-4 text-gray-500 cursor-pointer" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
          </div>
          <p className="text-sm text-gray-600">Chat duration: 1h 50 min 11 s</p>
          <p className="text-sm text-gray-600">Groups: <span className="font-medium">General</span></p>
        </div>

        <div className="p-4">
          <div className="flex justify-between items-center">
            <h4 className="font-semibold text-gray-800">Copilot</h4>
            <svg className="w-4 h-4 cursor-pointer text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
          </div>
        </div>
      </div>
    </section>





    
  );
};

export default Chats;
