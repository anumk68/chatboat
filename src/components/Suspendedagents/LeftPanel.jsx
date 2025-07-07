import React from "react";

const LeftPanel = () => {
  return (
    <div class="flex flex-col items-center justify-center text-center">
  <img 
    src="//cdn.livechat-static.com/webapp/img/agents/empty-state/suspended-agents.svg?f5f8884e8b536ed87907bc6d054a6a23" 
    alt="Empty suspended agents list image"
    class="w-40 h-40 mb-4"
  />

  <h2 class="text-2xl font-semibold text-gray-800 mb-2">
    No suspended agents
  </h2>

  <p class="text-base text-gray-600 mb-4 max-w-md">
    Once you suspend an agent, they’ll show up here.
  </p>

  <button 
    type="button" 
    class="px-5 py-2.5 bg-blue-600 text-white font-medium text-sm rounded-md hover:bg-blue-700 transition cursor-pointer"
  >
    See active agents
  </button>
</div>

  );
};

export default LeftPanel;
