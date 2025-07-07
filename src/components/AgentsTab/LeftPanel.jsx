import React, { useEffect, useRef, useState } from "react";

const LeftPanel = () => {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("Accepting chats");
  const[actionMenuOpen, setActionMenuOpen]= useState(false);

  const dropdownRef = useRef();
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (newStatus) => {
    setStatus(newStatus);
    setOpen(false);
  };


  const getStatusIndicator = () => {
    switch (status) {
      case "Accepting chats":
        return (
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-600"></span>
            {status}
          </span>
        );
      case "Not accepting chats":
        return (
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-600"></span>
            {status}
          </span>
        );
      case "Log out":
        return (
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-gray-600"></span>
            {status}
          </span>
        );
      default:
        return status;
    }
  };

  return (
    <>
      <div className="flex gap-8 py-6">
        <div className="w-full space-y-6">
          {/* Top Controls */}
          <div className="flex justify-between items-center gap-4">
            {/* Search */}
            <div className="flex items-center border border-gray-300 rounded-md px-3 py-2 w-3/5 bg-white shadow-sm">
              <svg
                className="w-5 h-5 text-gray-500 mr-2"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 10a7 7 0 1 0 14 0 7 7 0 0 0-14 0M21 21l-6-6" />
              </svg>
              <input
                type="text"
                placeholder="Search agent"
                className="w-full focus:outline-none"
              />
            </div>

            {/* Buttons */}
            <div className="flex gap-4">
              <button
                type="button"
                className="flex items-center gap-2 bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 px-4 py-2 rounded-md text-sm font-medium transition"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" width="20" height="20">
                  <path d="M8.018 9.595c-.351-.15-.768.105-.768.487v1.957c0 .272.147.522.393.638.749.352 2.476 1.053 4.357 1.053 1.88 0 3.607-.7 4.356-1.053a.7.7 0 0 0 .393-.637v-1.958c0-.382-.417-.637-.768-.487-.867.369-2.367.885-3.982.885-1.614 0-3.114-.516-3.981-.885" />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="m6.873 18.977 2.627.002v3.25l5.018-3.246 2.599.002c2.409 0 4.566-1.793 4.753-4.326.17-2.307.178-5.682-.007-7.99-.186-2.313-2.045-4.084-4.314-4.247a80 80 0 0 0-11.08 0c-2.27.163-4.13 1.934-4.315 4.247-.186 2.308-.21 5.683-.04 7.99.188 2.533 2.35 4.318 4.76 4.318"
                  />
                </svg>
                Add new chatbot
              </button>

              <button
                type="button"
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width="20" height="20">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14m-7-7v14" />
                </svg>
                Invite agents
              </button>
            </div>
          </div>

          {/* Table Section */}
          <div className="w-full" role="table">
            <div className="px-4 py-2">
              <h2 className="text-xl font-semibold text-gray-700">Active (1)</h2>
            </div>

            {/* Column Headers */}
            <div className="flex items-center px-4 mb-6 py-2 border-b border-gray-200 text-sm text-gray-500" role="row">
              <div className="w-1/3 cursor-pointer">Name</div>
              <div className="w-1/4 cursor-pointer">Role</div>
              <div className="w-1/4 cursor-pointer flex items-center gap-1">
                Status
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" width="16" height="16" viewBox="0 0 24 24">
                  <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v14m0-14L8 9m4-4 4 4" />
                </svg>
              </div>
              <div className="w-1/6">&nbsp;</div>
            </div>

            {/* Add Agent Row */}
            <div className="flex items-center px-4 py-3 cursor-pointer hover:bg-gray-50" role="row">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" width="20" height="20" viewBox="0 0 24 24">
                    <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14m-7-7v14" />
                  </svg>
                </div>
                <p className="text-sm text-gray-600">Add new agent</p>
              </div>
            </div>

            {/* Agent Row */}
            <div className="flex items-center px-4 py-3 mt-6 bg-[#e7e7e7] rounded-md" role="row">
              {/* Name */}
              <div className="w-1/3 flex items-center pt-3 gap-3" role="cell">
                <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
                  SD
                </div>
                <div>
                  <p className="text-sm font-medium text-black">Shree Digirush</p>
                  <p className="text-xs text-gray-600">(You)</p>
                  <p className="text-xs text-gray-600">shree.digirush@gmail.com</p>
                </div>
              </div>

              {/* Role */}
              <div className="w-1/4" role="cell">
                <span className="text-sm font-medium bg-black text-white px-2 py-1 rounded">Owner</span>
              </div>

              {/* Status Dropdown */}
              <div className="w-1/4 relative" ref={dropdownRef}>
                <div
                  onClick={() => setOpen(!open)}
                  className="flex items-center text-sm px-3 py-1.5 rounded cursor-pointer transition"
                >
                  {getStatusIndicator()}
                  {open ? (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 13" width="10" height="10" className="ml-1 rotate-90">
                      <path fill="currentColor" d="M0.664 11.172 5.244 6.58 0.664 1.99l1.41-1.41 6 6-6 6z" />
                    </svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 13" width="10" height="10" className="ml-1">
                      <path fill="currentColor" d="M7.336 1.828 2.756 6.418l4.58 4.59-1.41 1.41-6-6 6-6z" />
                    </svg>
                  )}
                </div>

                {open && (
                  <div className="absolute z-50 mt-2 w-56 bg-white border border-gray-200 rounded-md shadow-lg transition-opacity duration-200">
                    <ul className="py-1 text-sm text-gray-700">
                      <li>
                        <button onClick={() => handleSelect("Accepting chats")} className="flex items-center w-full px-4 py-2 hover:bg-gray-100">
                          <span className="w-2 h-2 rounded-full bg-green-600 mr-3"></span>Accepting chats
                        </button>
                      </li>
                      <li>
                        <button onClick={() => handleSelect("Not accepting chats")} className="flex items-center w-full px-4 py-2 hover:bg-gray-100">
                          <span className="w-2 h-2 rounded-full bg-red-600 mr-3"></span>Not accepting chats
                        </button>
                      </li>
                      <li>
                        <button onClick={() => handleSelect("Log out")} className="flex items-center w-full px-4 py-2 hover:bg-gray-100">
                          <span className="w-2 h-2 rounded-full bg-gray-600 mr-3"></span>Log out
                        </button>
                      </li>
                    </ul>
                  </div>
                )}
              </div>


              {/* Actions Dropdown */}
<div className="w-1/6 relative text-right" ref={dropdownRef}>
  <button
    type="button"
    onClick={() => setActionMenuOpen(prev => !prev)}
    className="p-2 rounded-full hover:bg-gray-100 transition cursor-pointer"
    aria-label="Actions"
  >
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" width="20" height="20" viewBox="0 0 24 24">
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
    <div className="absolute right-0 mt-2 w-56 bg-white border border-gray-200 rounded-md shadow-lg z-50" role="dialog">
      <ul className="text-sm text-gray-700 py-1" role="menu">
        <li>
          <button className="w-full px-4 py-2 text-left hover:bg-gray-100 cursor-pointer" role="menuitem">
            Edit profile
          </button>
        </li>
        <li>
          <button className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center justify-between cursor-pointer" role="menuitem">
            Edit chatbot story
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" width="16" height="16" viewBox="0 0 24 24">
              <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 7H6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-5M10 14 20 4M15 4h5v5" />
            </svg>
          </button>
        </li>
        <li>
          <button className="w-full px-4 py-2 text-left hover:bg-gray-100 cursor-pointer" role="menuitem">
            Change chat limit
          </button>
        </li>
        <li>
          <button className="w-full px-4 py-2 text-left hover:bg-gray-100 cursor-pointer" role="menuitem">
            View bot reports
          </button>
        </li>
        <li>
          <button className="w-full px-4 py-2 text-left hover:bg-gray-100 border-t cursor-pointer" role="menuitem">
            Disable chatbot
          </button>
        </li>
        <li>
          <button className="w-full px-4 py-2 text-left text-red-600 hover:bg-red-100 cursor-pointer" role="menuitem">
            Delete chatbot
          </button>
        </li>
      </ul>
    </div>
  )}
</div>

            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default LeftPanel;
