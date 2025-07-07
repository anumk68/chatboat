import React, { useState } from "react";
import AgentsTab from "./AgentsTab";
import ChatbotsTab from "./chatbotstab";
import GroupsTab from "./Groups";
import SuspendedAgentsTab from "./Suspendedagents";

const tabs = ["Agents", "Chatbots", "Groups", "Suspended agents"];

export default function Tabs() {
  const [activeTab, setActiveTab] = useState("Agents");

  const getTabPanels = () => {
    switch (activeTab) {
      case "Agents":
        return AgentsTab();
      case "Chatbots":
        return ChatbotsTab();
      case "Groups":
        return GroupsTab();
      case "Suspended agents":
        return SuspendedAgentsTab();
      default:
        return { leftPanel: null, rightPanel: null };
    }
  };

  const { leftPanel, rightPanel } = getTabPanels();

  return (
    <section className="flex-1 flex h-full text-sm text-gray-800 overflow-hidden">
      {/* Left Panel */}
      <div className="w-2/3 flex flex-col">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center">
          <h3 className="text-lg font-semibold">Team</h3>
          <button className="text-sm text-blue-600 hover:underline cursor-pointer">Invite settings</button>
        </div>

        <div className="px-4 border-b border-gray-200 py-5">
          <div className="flex gap-6 text-sm ">
            {tabs.map((tab) => (
              <div
                key={tab}
                className={`pb-2 cursor-pointer ${
                  activeTab === tab
                    ? "border-b-2 border-blue-600 text-blue-600 font-medium"
                    : "text-gray-500"
                }`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </div>
            ))}
          </div>
        </div>

        <div className="flex-1 p-4 overflow-y-auto">{leftPanel}</div>
      </div>

      {/* Right Panel */}
      <div className="w-1/3 border-l border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center">
          <h3 className="text-lg font-semibold">Details</h3>
          <button className="text-gray-500 hover:text-gray-700">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="flex-1 p-4 overflow-y-auto">{rightPanel}</div>
      </div>
    </section>
  );
}
