// import React, { useState } from "react";

// import Allcustomers from "./Allcustomers";
// const tabs = ["Allcustomers(1)", "Chatbots", "Groups", "Suspended agents"];

// export default function Tabs() {
//   const [activeTab, setActiveTab] = useState("Agents");

//   const getTabPanels = () => {
//     switch (activeTab) {
//       case "Agents":
//         return AgentsTab();
//       case "Chatbots":
//         return ChatbotsTab();
//       case "Groups":
//         return GroupsTab();
//       case "Suspended agents":
//         return SuspendedAgentsTab();
//       default:
//         return { leftPanel: null, rightPanel: null };
//     }
//   };

//   const { leftPanel, rightPanel } = getTabPanels();

//   return (
//     <section className="flex-1 flex h-full text-sm text-gray-800 overflow-hidden">
//       {/* Left Panel */}
//       <div className="w-2/3 flex flex-col">
//         <div className="p-4 border-b border-gray-200 flex justify-between items-center">
//           <h3 className="text-lg font-semibold">Team</h3>
//           <button className="text-sm text-blue-600 hover:underline cursor-pointer">Invite settings</button>
//         </div>

//         <div className="px-4 border-b border-gray-200 py-5">
//           <div className="flex gap-6 text-sm ">
//             {tabs.map((tab) => (
//               <div
//                 key={tab}
//                 className={`pb-2 cursor-pointer ${
//                   activeTab === tab
//                     ? "border-b-2 border-blue-600 text-blue-600 font-medium"
//                     : "text-gray-500"
//                 }`}
//                 onClick={() => setActiveTab(tab)}
//               >
//                 {tab}
//               </div>
//             ))}
//           </div>
//         </div>

//         <div className="flex-1 p-4 overflow-y-auto">{leftPanel}</div>
//       </div>

//       {/* Right Panel */}
//       <div className="w-1/3 border-l border-gray-200 flex flex-col">
//         <div className="p-4 border-b border-gray-200 flex justify-between items-center">
//           <h3 className="text-lg font-semibold">Details</h3>
//           <button className="text-gray-500 hover:text-gray-700">
//             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
//             </svg>
//           </button>
//         </div>
//         <div className="flex-1 p-4 overflow-y-auto">{rightPanel}</div>
//       </div>
//     </section>
//   );
// }

// traffics/Tabs.jsx
import React, { useRef, useState } from "react";
import Allcustomers from "./Allcustomers";
import Chatting from "./Chatting";
import Supervised from "./Supervised";
import Queued from "./Queued";
import WaitingForReply from "./Waiting for reply";
import Invited from "./Invited";
import Browsing from "./Browsing";

const tabItems = [
  { label: "All customers", count: 1, key: "all" },
  { label: "Chatting", count: 1, key: "chatting" },
  { label: "Supervised", count: 0, key: "supervised" },
  { label: "Queued", count: 0, key: "queued" },
  { label: "Waiting for reply", count: 0, key: "waiting" },
  { label: "Invited", count: 0, key: "invited" },
  { label: "Browsing", count: 0, key: "browsing" },
];

export default function Tabs() {
  const [activeTab, setActiveTab] = useState("all");

  const [actionMenuOpen, setActionMenuOpen] = useState(false);
  const dropdownRef = useRef();

    const renderPanel = () => {
      switch (activeTab) {
        case "all":
          return <Allcustomers />;
        case "chatting":
          return <Chatting />;
        case "supervised":
          return <Supervised />;
        case "queued":
          return <Queued />;
        case "waiting":
          return <WaitingForReply />;
        case "invited":
          return <Invited />;
        case "browsing":
          return <Browsing />;
        default:
          return null;
      }
    };

  return (
    <div className="flex w-full items-center justify-between p-4 overflow-y-hidden">
      <div className="w-full h-screen ">
        <div class="flex w-full items-center justify-between p-4 border-b border-gray-200 ">
          <div class="flex items-center">
            <button class=" text-gray-500 hover:bg-gray-100 focus:outline-none">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                width="20"
                height="20"
                class="text-gray-600"
              >
                <path
                  stroke="currentColor"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 4v16M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"
                ></path>
              </svg>
            </button>
            <h4 class="ml-3 text-lg font-semibold text-gray-800">Traffic</h4>
          </div>
        </div>

        <div className="flex items-center justify-between space-x-4  border-b border-gray-200 mb-4">
          <div className="w-full">
            {tabItems.map(({ label, count, key }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-4 py-2 text-sm font-medium border-b-2 cursor-pointer ${
                  activeTab === key
                    ? "border-blue-600 text-blue-600"
                    : "border-transparent text-gray-500 hover:bg-gray-200"
                }`}
              >
                {label}
                <span
                  className={`ml-1 text-xs ${
                    activeTab === key ? "text-blue-600" : "text-gray-400"
                  }`}
                >
                  ({count})
                </span>
              </button>
            ))}
          </div>



          {/* actions */}
          <div className="  border-l b border-gray-200" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setActionMenuOpen((prev) => !prev)}
              className="p-2 rounded-full hover:bg-gray-100 transition cursor-pointer"
              aria-label="Actions"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                width="20"
                height="20"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 12a1 1 0 1 0 2 0 1 1 0 0 0-2 0M11 12a1 1 0 1 0 2 0 1 1 0 0 0-2 0M18 12a1 1 0 1 0 2 0 1 1 0 0 0-2 0"
                />
              </svg>
            </button>

            {actionMenuOpen && (
              <div
                class="absolute  top-48  left-48 transform translate-x-[1262px] transition-opacity duration-300 bg-white shadow-lg rounded-lg w-80 z-50 p-4"
                role="dialog"
                tabindex="-1"
              >
                <span class="text-sm font-semibold text-gray-700 mb-3 block  border-b border-gray-300">
                  Manage segments
                </span>
                <div class="space-y-2">
                  {/* <!-- Segment Item --> */}
                  <div class="flex items-center justify-between p-2 rounded hover:bg-gray-100 cursor-pointer">
                    <div class="flex items-center space-x-2">
                      <svg
                        class="w-5 h-5 text-gray-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M8 12a1 1 0 1 0 2 0 1 1 0 0 0-2 0M14 12a1 1 0 1 0 2 0 1 1 0 0 0-2 0M14 19a1 1 0 1 0 2 0 1 1 0 0 0-2 0M8 19a1 1 0 1 0 2 0 1 1 0 0 0-2 0M14 5a1 1 0 1 0 2 0 1 1 0 0 0-2 0M8 5a1 1 0 1 0 2 0 1 1 0 0 0-2 0"
                        />
                      </svg>
                      <span class="text-sm font-medium text-gray-800">
                        Chatting
                      </span>
                    </div>
                    <div class="flex space-x-1">
                      <button
                        class="p-1 hover:bg-gray-200 rounded"
                        aria-label="Edit segment"
                      >
                        <svg
                          class="w-5 h-5 text-gray-600"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="m13.5 6.5 4 4M4 20h4L18.5 9.5a2.829 2.829 0 0 0-4-4L4 16z"
                          />
                        </svg>
                      </button>
                      <button
                        class="p-1 hover:bg-gray-200 rounded"
                        aria-label="Delete segment"
                      >
                        <svg
                          class="w-5 h-5 text-gray-600"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="m5 7 1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-12M4 7h16m-10 4v6m4-6v6M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* <!-- Example: Supervised --> */}
                  <div class="flex items-center justify-between p-2 rounded hover:bg-gray-100 cursor-pointer">
                    <div class="flex items-center space-x-2">
                      <svg
                        class="w-5 h-5 text-gray-500"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="M8 12a1 1 0 1 0 2 0 1 1 0 0 0-2 0M14 12a1 1 0 1 0 2 0 1 1 0 0 0-2 0M14 19a1 1 0 1 0 2 0 1 1 0 0 0-2 0M8 19a1 1 0 1 0 2 0 1 1 0 0 0-2 0M14 5a1 1 0 1 0 2 0 1 1 0 0 0-2 0M8 5a1 1 0 1 0 2 0 1 1 0 0 0-2 0"
                        />
                      </svg>
                      <span class="text-sm font-medium text-gray-800">
                        Supervised
                      </span>
                    </div>
                    <div class="flex space-x-1">
                      <button
                        class="p-1 hover:bg-gray-200 rounded"
                        aria-label="Edit segment"
                      >
                        <svg
                          class="w-5 h-5 text-gray-600"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="m13.5 6.5 4 4M4 20h4L18.5 9.5a2.829 2.829 0 0 0-4-4L4 16z"
                          />
                        </svg>
                      </button>
                      <button
                        class="p-1 hover:bg-gray-200 rounded"
                        aria-label="Delete segment"
                      >
                        <svg
                          class="w-5 h-5 text-gray-600"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="m5 7 1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2l1-12M4 7h16m-10 4v6m4-6v6M9 7V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="mt-4">
  {renderPanel()}
</div>
      </div>

      {/* <!-- Right Sidebar --> */}
      <div class="hidden lg:flex flex-col h-screen border-l border-gray-200">
        <div class="flex flex-col items-center p-4 space-y-4">
          <button class="p-2 rounded-md text-gray-500 hover:bg-gray-100 focus:outline-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              width="20"
              height="20"
            >
              <path
                stroke="currentcolor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6.168 18.849A4 4 0 0 1 10 16h4a4 4 0 0 1 3.834 2.855M3 12a9 9 0 1 0 18.001 0A9 9 0 0 0 3 12m6-2a3 3 0 1 0 6 0 3 3 0 0 0-6 0"
              ></path>
            </svg>
          </button>
          <button class="p-2 rounded-md text-gray-500 hover:bg-gray-100 focus:outline-none">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              width="20"
              height="20"
            >
              <path
                stroke="currentcolor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M5 12h14m-7-7v14"
              ></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
