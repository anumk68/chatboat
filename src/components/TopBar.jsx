import React from 'react';
import { AlignJustify } from 'lucide-react';

const TopBar = ({ onToggle }) => (
  <div className="bg-black text-white px-6 py-3 flex items-center justify-between border-b border-gray-800 shadow-md h-16">
    <div className="cursor-pointer " onClick={onToggle}>
      <AlignJustify />
    </div>
    <div className="flex-1 max-w-md ml-4">
      <input
        type="text"
        placeholder="Search or ask"
        className="bg-gray-800 text-white px-4 py-1.5 rounded-md w-full focus:outline-none"
      />
    </div>
    <div className="flex items-center gap-4 ml-4">
      <button className="bg-gray-800 text-white text-xs px-3 py-1 rounded flex items-center gap-1 border border-gray-700">
        <span>Invite</span>
        <span className="rounded-full w-2 h-2 bg-blue-500" />
      </button>
      <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-xs font-bold">
        S
      </div>
    </div>
  </div>
);

export default TopBar;
