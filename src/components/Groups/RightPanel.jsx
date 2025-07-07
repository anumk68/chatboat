import React from "react";

const RightPanel = () => {
  return (
   <>
    <div class=" w-full">
  <div class="space-y-4" data-testid="group-details" aria-label="Group details draggable sections" data-rbd-droppable-id="group-details" data-rbd-droppable-context-id="15">
    <div data-rbd-draggable-context-id="15" data-rbd-draggable-id="details" class="bg-white shadow rounded-lg">
     
      <div class="">
        <div class="p-4 max-h-28 overflow-hidden">
          <div class="flex items-start space-x-4">
            <div class="w-16 h-16 bg-blue-600 rounded-md flex items-center justify-center relative">
              <div class="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
              <span class="text-2xl font-semibold text-white">G</span>
            </div>
            <div>
              <div data-testid="tooltip-trigger">
                <h2 class="text-xl font-semibold">General <span class="text-sm text-gray-500 bg-yellow-100 px-3 py-1 rounded">Default</span></h2>
              </div>
              <h3 class="text-sm text-gray-500">
                ID: 0
                <svg class="inline w-4 h-4 ml-1" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2m0-6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2z"></path>
                </svg>
                | All agents belong to this group.
              </h3>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div data-rbd-draggable-context-id="15" data-rbd-draggable-id="members" class="bg-white shadow rounded-lg">
     
      <div class="">
        <div class="flex items-center justify-between p-4 border-b border-gray-200" aria-expanded="true" data-testid="details-card-label">
          <h5 class="text-sm font-semibold">Members (2)</h5>
          <button class="p-2 text-gray-600 hover:text-gray-800" aria-disabled="false" type="button" aria-expanded="true">
            <svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m9 6 6 6-6 6"></path>
            </svg>
          </button>
        </div>
        <div class="p-4 max-h-20 overflow-hidden">
          <div class="space-y-2">
            <div class="flex items-center space-x-2">
              <div class="w-6 h-6 rounded-full relative">
                <img class="w-full h-full rounded-full" src="https://cdn.files-text.com/us-south1/api/lc/img/19219173/159027dc6d5da3f9a9bc2ed6578b183c.png" alt="avatar"/>
                <div class="absolute bottom-0 right-0 w-2 h-2 bg-green-500 rounded-full border border-white"></div>
              </div>
              <div data-testid="tooltip-trigger cursor-pointer">
                <p class="text-sm">digirushsolutions.com</p>
              </div>
            </div>
            <div class="flex items-center space-x-2">
              <div class="w-6 h-6 bg-purple-200 rounded-full flex items-center justify-center relative">
                <div class="absolute bottom-0 right-0 w-2 h-2 bg-green-500 rounded-full border border-white"></div>
                <span class="text-xs font-bold text-white uppercase">S</span>
              </div>
              <div data-testid="tooltip-trigger  cursor-pointer">
                <p class="text-sm">Shree Digirush</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div data-rbd-draggable-context-id="15" data-rbd-draggable-id="performance" class="bg-white shadow rounded-lg">
      <div>
        <div class="flex items-center justify-between p-4 border-b border-gray-200" aria-expanded="true" data-testid="details-card-label">
          <h5 class="text-sm font-semibold">Performance</h5>
          <button class="p-2 text-gray-600 hover:text-gray-800" aria-disabled="false" type="button" aria-expanded="true">
            <svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m9 6 6 6-6 6"></path>
            </svg>
          </button>
        </div>
        <div class="p-4 max-h-40 overflow-hidden">
          <dl class="space-y-2">
            <a class="flex items-center justify-between text-gray-700 hover:text-gray-900">
              <dd class="flex items-center space-x-2">
                <svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m3 20 1.3-3.9c-1.124-1.662-1.53-3.63-1.144-5.538S4.696 6.936 6.4 5.726s3.845-1.827 6.024-1.739c2.179.089 4.248.877 5.821 2.22 1.574 1.342 2.546 3.147 2.735 5.078s-.417 3.858-1.706 5.422c-1.29 1.564-3.173 2.659-5.302 3.08-2.13.422-4.358.142-6.272-.787z"></path>
                </svg>
                <span>Total chats</span>
              </dd>
              <dt>0</dt>
            </a>
            <a class="flex items-center justify-between text-gray-700 hover:text-gray-900">
              <dd class="flex items-center space-x-2">
                <svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 19a2 2 0 1 0 4 0 2 2 0 0 0-4 0M15 19a2 2 0 1 0 4 0 2 2 0 0 0-4 0"></path>
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17H6V3H4"></path>
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m6 5 14 1-1 7H6"></path>
                </svg>
                <span>Goals</span>
              </dd>
              <dt>0</dt>
            </a>
            <a class="flex items-center justify-between text-gray-700 hover:text-gray-900">
              <dd class="flex items-center space-x-2">
                <svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m13.655 3.39-3.7 4.858c-.331.324-.519.772-.519 1.237v8.761c0 .965.805 1.754 1.788 1.754h5.006a1.78 1.78 0 0 0 1.635-1.061l2.914-6.674c.76-1.737-.536-3.666-2.458-3.666h-3.263l.85-4.017a1.3 1.3 0 0 0-.367-1.202 1.35 1.35 0 0 0-1.886.01M4.788 20c.983 0 1.788-.79 1.788-1.754V11.23c0-.965-.805-1.754-1.788-1.754-.984 0-1.788.789-1.788 1.754v7.016C3 19.211 3.804 20 4.788 20"></path>
                </svg>
                <span>Chat satisfaction</span>
              </dd>
              <dt>n/a</dt>
            </a>
          </dl>
          <button class="mt-4 px-4 py-2 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 cursor-pointer">View reports</button>
        </div>
      </div>
    </div>


    {/* <div data-rbd-draggable-context-id="15" data-rbd-draggable-id="chatAssignment" class="bg-white shadow rounded-lg">
      <span class="inline-flex items-center p-2 cursor-move" tabindex="0" role="button" aria-describedby="rbd-hidden-text-15-hidden-text-95" data-rbd-drag-handle-draggable-id="chatAssignment" data-rbd-drag-handle-context-id="15" draggable="false">
        <svg class="w-4 h-4 text-gray-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12a1 1 0 1 0 2 0 1 1 0 0 0-2 0M14 12a1 1 0 1 0 2 0 1 1 0 0 0-2 0M14 19a1 1 0 1 0 2 0 1 1 0 0 0-2 0M8 19a1 1 0 1 0 2 0 1 1 0 0 0-2 0M14 5a1 1 0 1 0 2 0 1 1 0 0 0-2 0M8 5a1 1 0 1 0 2 0 1 1 0 0 0-2 0"></path>
        </svg>
      </span>
      <div class="border-t">
        <div class="flex items-center justify-between p-4 border-b" aria-expanded="true" data-testid="details-card-label">
          <div class="flex items-center space-x-2">
            <div>Chat assignment</div>
            <div data-testid="tooltip-trigger">
              <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8h.01M11 12h1v4h1M3 12a9 9 0 1 0 18.001 0A9 9 0 0 0 3 12"></path>
              </svg>
            </div>
          </div>
          <button class="p-2 text-gray-600 hover:text-gray-800" aria-disabled="false" type="button" aria-expanded="true">
            <svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m9 6 6 6-6 6"></path>
            </svg>
          </button>
        </div>
        <div class="p-4 max-h-11 overflow-hidden">
          <button class="text-blue-600 hover:text-blue-800">Manage chat assignment</button>
        </div>
      </div>
    </div>
    <div data-rbd-draggable-context-id="15" data-rbd-draggable-id="routingRules" class="bg-white shadow rounded-lg">
      <span class="inline-flex items-center p-2 cursor-move" tabindex="0" role="button" aria-describedby="rbd-hidden-text-15-hidden-text-95" data-rbd drag-handle-draggable-id="routingRules" data-rbd-drag-handle-context-id="15" draggable="false">
        <svg class="w-4 h-4 text-gray-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12a1 1 0 1 0 2 0 1 1 0 0 0-2 0M14 12a1 1 0 1 0 2 0 1 1 0 0 0-2 0M14 19a1 1 0 1 0 2 0 1 1 0 0 0-2 0M8 19a1 1 0 1 0 2 0 1 1 0 0 0-2 0M14 5a1 1 0 1 0 2 0 1 1 0 0 0-2 0M8 5a1 1 0 1 0 2 0 1 1 0 0 0-2 0"></path>
        </svg>
      </span>
      <div class="border-t">
        <div class="flex items-center justify-between p-4 border-b" aria-expanded="true" data-testid="details-card-label">
          <div class="flex items-center space-x-2">
            <div>Routing rules</div>
            <div data-testid="tooltip-trigger">
              <svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8h.01M11 12h1v4h1M3 12a9 9 0 1 0 18.001 0A9 9 0 0 0 3 12"></path>
              </svg>
            </div>
          </div>
          <button class="p-2 text-gray-600 hover:text-gray-800" aria-disabled="false" type="button" aria-expanded="true">
            <svg class="w-5 h-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m9 6 6 6-6 6"></path>
            </svg>
          </button>
        </div>
        <div class="p-4 max-h-11 overflow-hidden">
          <button class="text-blue-600 hover:text-blue-800">Manage routing rules</button>
        </div>
      </div>
    </div> */}
  </div>
</div>
   
   </>
  );
};

export default RightPanel;
