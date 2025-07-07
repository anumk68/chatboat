import React, { useEffect, useRef, useState } from "react";

const LeftPanel = () => {
  const [actionMenuOpen, setActionMenuOpen] = useState(false);

  const dropdownRef = useRef();
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setActionMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);



  return (
    <>
      <div className="flex gap-8 py-6">
        <div className="w-full space-y-6">
          {/* Top Controls */}
          <div className="flex justify-between items-center gap-4">
            {/* Buttons */}
            <div className="flex gap-4">
              <button
                type="button"
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md text-sm font-medium transition"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 12h14m-7-7v14"
                  />
                </svg>
                Add new Groups
              </button>
            </div>
          </div>

          {/* Table Section */}
          <div className="w-full" role="table">
            <div className="px-4 py-2">
              <h2 className="text-xl font-semibold text-gray-700">
                Active (1)
              </h2>
            </div>

            {/* Column Headers */}
            <div
              className="flex items-center px-4 mb-6 py-2 rounded border-b border-gray-200 text-sm text-gray-500"
              role="row"
            >
              <div className="w-1/3 cursor-pointer">Name</div>
              <div className="w-1/4 cursor-pointer">Member</div>
              <div className="w-1/4 cursor-pointer flex items-center gap-1">
                Status
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 5v14m0-14L8 9m4-4 4 4"
                  />
                </svg>
              </div>
              <div className="w-1/6">&nbsp;</div>
            </div>

            <div
              class="flex items-center w-full justify-between px-4 py-3 bg-[#e7e7e7] hover:bg-gray-50"
              role="row"
              aria-selected="true"
            >
              <div class="flex items-center w-1/4 gap-3" role="cell">
                <div class="flex items-center justify-center w-10 h-10 rounded-md bg-blue-600 text-white text-sm font-semibold">
                  G
                </div>
                <div>
                  <p class="text-sm font-medium text-gray-900">General</p>
                  <p class="text-xs text-gray-500">2 members</p>
                </div>
              </div>

              <div class="w-1/4 flex  items-center" role="cell">
                <div class="w-8 h-8 rounded-full overflow-hidden border border-gray-200">
                  <img
                    src="https://cdn.files-text.com/us-south1/api/lc/img/19219173/159027dc6d5da3f9a9bc2ed6578b183c.png"
                    alt="Agent 1"
                    class="w-full h-full object-cover"
                  />
                </div>
                <div class="w-8 h-8 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center">
                  SD
                </div>
              </div>

              <div class="" role="cell">
                <button className="flex items-center w-full px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  <span className="w-2 h-2 rounded-full bg-green-600 mr-3"></span>
                  2/2 accepting chats
                </button>
              </div>

              {/* Actions Dropdown */}
              <div className="w-1/6 relative  text-end" ref={dropdownRef}>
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
                    className="absolute right-0 mt-2  text-center bg-white border border-gray-200 rounded-md shadow-lg z-50"
                    role="dialog"
                  >
                    <ul className="text-sm text-gray-700 py-1" role="menu">
                      <li>
                        <button
                          className="w-full px-4 py-2 text-left hover:bg-gray-100 cursor-pointer"
                          role="menuitem"
                        >
                          View Reports
                        </button>
                      </li>
                   
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div class="flex flex-col items-center justify-center text-center p-6">
  <img 
    src="//cdn.livechat-static.com/webapp/img/agents/groups/team-structure.svg?ffa7f888d40bae7cf4d1c631a973f99c" 
    alt="Team structure image"
    class="w-28 h-28 mb-4"
  />

  <h3 class="text-2xl font-semibold text-gray-800 mb-2">
    Create groups to organize your team
  </h3>

  <p class="text-sm text-gray-600 mb-4 max-w-md">
    Groups help to automatically route chats to the right agents based on skill, language, or brand.
  </p>

  <button 
    type="button" 
    class="px-5 py-2.5 bg-blue-600 text-white font-medium text-sm rounded-md hover:bg-blue-700 transition cursor-pointer"
  >
    Create group
  </button>
</div>

          </div>
        </div>
      </div>
    </>
  );
};

export default LeftPanel;
