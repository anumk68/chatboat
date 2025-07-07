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
                <div className="flex items-center gap-2 ">
                  <p className="font-medium text-gray-900">
                    digirushsolutions.com
                  </p>

                  <span className="bg-purple-200 rounded px-2 py-1">
                    Chatbot
                  </span>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Product Expert</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">
                    6d976fc74d8a9a4ffa9e5f385948b2b9
                  </p>
                </div>
              </div>
            </div>
            <button type="button" className="text-gray-500 hover:text-gray-700">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="m9 6 6 6-6 6"
                />
              </svg>
            </button>
          </div>
          <hr className="border-gray-200" />
          <div className="space-y-1">
            <p className="font-semibold text-sm">Bot created by:</p>
            <div className="flex items-center space-x-2 cursor-pointer">
              <div className="w-8 h-8 rounded-full bg-gray-200"></div>
              <span className="text-gray-500">Shree Digirush</span>
            </div>
          </div>

          <hr className="border-gray-200" />
          <div className="space-y-1">
            <p className="font-semibold text-sm">Chatbot Account</p>
            <p className="text-gray-500">
              Email:{" "}
              <span className="text-black">shree.digirush@gmail.com</span>
            </p>
            <p className="text-gray-500">
              chatbot limit: <span className="text-black">1/1</span>
            </p>
            <hr className="border-gray-200" />
             <p className="text-gray-500">
              chatbot limit: <span className="text-black">500 concurrent chats</span>
            </p>
            <p className="text-gray-500">
             Login status: <span className="text-black">Accepting chats</span>
            </p>
          </div>

          
        </div>

        <div className="bg-white shadow rounded-xl p-4">
          <div className="flex items-center justify-between">
            <h5 className="text-sm font-semibold text-gray-700">Groups (1)</h5>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 text-gray-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="m9 6 6 6-6 6"
              />
            </svg>
          </div>
          <div className="flex items-center mt-3 space-x-3 cursor-pointer">
            <div className="w-6 h-6 bg-purple-500 rounded-lg flex items-center justify-center text-xs font-bold text-white">
              G
            </div>
            <span className="text-sm text-gray-700">General</span>
          </div>
        </div>

      

        <div className="bg-white shadow rounded-xl p-4">
          <div className="flex items-center justify-between">
            <h5 className="text-sm font-semibold text-gray-700">Performance</h5>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 text-gray-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="m9 6 6 6-6 6"
              />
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

          <button className="mt-4 bg-blue-600 text-white px-4 py-2 text-sm rounded hover:bg-blue-700 cursor-pointer">
            View reports
          </button>
        </div>
      </div>
    </>
  );
};

export default RightPanel;
