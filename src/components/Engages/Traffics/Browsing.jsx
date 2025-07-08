import React from 'react';



const Browsing = () => {
    return (
        <>
    <div  className="flex flex-col h-[100vh]">
          <div class="flex items-center space-x-4">
        <button
          type="button"
          class="flex items-center bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded px-3 py-1.5 transition-all duration-200 cursor-pointer"
        >
          <span class="mr-2 flex-shrink-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                fill="inherit"
                stroke="currentColor"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M10 8.002v11a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1v-5m11-6a3 3 0 0 1 0 6m-6-6 4.524-3.77A.9.9 0 0 1 18 4.924V17.08a.9.9 0 0 1-1.476.692L12 14.002H4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z"
              />
            </svg>
          </span>
          <span>Create campaign</span>
        </button>

       
      </div>

      <div >
  <div className="relative flex flex-col h-[73vh] overflow-x-auto  mt-5">
  <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
    <thead className="text-xs text-gray-600 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
      <tr>
        <th scope="col" className="px-8 py-4 border-r border-gray-300 whitespace-nowrap">Name</th>
        <th scope="col" className="px-8 py-4 border-r border-gray-300  whitespace-nowrap">Email</th>
        <th scope="col" className="px-8 py-4 border-r border-gray-300 whitespace-nowrap">Actions</th>
        <th scope="col" className="px-8 py-4 border-r border-gray-300     whitespace-nowrap">Activity</th>
        <th scope="col" className="px-8 py-4 border-r border-gray-300   whitespace-nowrap">Chatting with</th>
        <th scope="col" className="px-8 py-4 border-r border-gray-300  whitespace-nowrap">Time on all pages</th>
        <th scope="col" className="px-8 py-4 border-r border-gray-300  whitespace-nowrap">Country</th>
        <th scope="col" className="px-8 py-4 border-r border-gray-300  whitespace-nowrap">State</th>
        <th scope="col" className="px-8 py-4 border-r border-gray-300  whitespace-nowrap">City</th>
        <th scope="col" className="px-8 py-4 border-r border-gray-300  whitespace-nowrap">Came from</th>
        <th scope="col" className="px-8 py-4 border-r border-gray-300  whitespace-nowrap">Device</th>
        <th scope="col" className="px-8 py-4 border-r border-gray-300  whitespace-nowrap">Last seen</th>
        <th scope="col" className="px-8 py-4 border-r border-gray-300  whitespace-nowrap">No. of visits</th>
        <th scope="col" className="px-8 py-4 border-r border-gray-300  whitespace-nowrap">Last Page</th>
        <th scope="col" className="px-8 py-4 border-r border-gray-300  whitespace-nowrap">No. of chats</th>
        <th scope="col" className="px-8 py-4 border-r border-gray-300  whitespace-nowrap">Sent campaigns</th>
        <th scope="col" className="px-8 py-4 border-r border-gray-300  whitespace-nowrap">Accepted campaigns</th>
        <th scope="col" className="px-8 py-4 border-r border-gray-300  whitespace-nowrap">Ignored campaigns</th>
        <th scope="col" className="px-8 py-4 border-r border-gray-300  whitespace-nowrap">Groups</th>
        <th scope="col" className="px-8 py-4 border-r border-gray-300  whitespace-nowrap">Last campaign</th>
        <th scope="col" className="px-8 py-4 border-r border-gray-300  whitespace-nowrap">IP</th>
        <th scope="col" className="px-8 py-4 border-r border-gray-300  whitespace-nowrap">Operating System</th>
        <th scope="col" className="px-8 py-4 border-r border-gray-300  whitespace-nowrap">Browser</th>
        <th scope="col" className="px-8 py-4 border-r border-gray-300  whitespace-nowrap">Customer ID</th>
 

      </tr>
      

    </thead>
    {/* tbody goes here */}   





<tr className=" dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50">
 

  <td className="px-8 py-4 whitespace-nowrap font-medium text-gray-900 dark:text-white">
    <div className="flex items-center space-x-2">
      <div className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-300 text-white text-xs font-bold">
        क
      </div>
      <span>क्लाइंट</span>
    </div>
  </td>

  <td className="px-8 py-4">-</td>

  <td className="px-8 py-4">
    <button className="text-blue-600 hover:underline text-sm font-medium">Supervise chat</button>
  </td>

  <td className="px-8 py-4 text-green-600 font-medium">Chatting</td>

  <td className="px-6 py-4 whitespace-nowrap">
    <div className="flex items-center space-x-2">
      <img
        className="w-6 h-6 rounded-full"
        src="https://cdn.files-text.com/us-south1/api/lc/img/19219173/159027dc6d5da3f9a9bc2ed6578b183c.png"
        alt="Chat avatar"
      />
      <span>digirushsolutions.com</span>
    </div>
  </td>

  <td className="px-8 py-4">1m 50s</td>

  <td className="px-8 py-4">
    <div className="flex items-center space-x-1">
      <img
        src="https://cdn.livechat-static.com/webapp/img/flags/in.png"
        alt="India flag"
        className="w-5 h-4"
      />
      <span>India</span>
    </div>
  </td>

  <td className="px-8 py-4">Chandigarh</td>

  <td className="px-8 py-4">Chandigarh</td>

  <td className="px-8 py-4">-</td>

  <td className="px-8 py-4">
    <div className="flex items-center space-x-1">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        width="20"
        height="20"
        className="text-gray-500"
      >
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M9 16v4m6-4v4m-8 0h10M3 5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"
        />
      </svg>
      <span>Desktop</span>
    </div>
  </td>

  <td className="px-8 py-4">
    <div className="flex items-center space-x-1">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        width="20"
        height="20"
        className="text-gray-500"
      >
        <path
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          d="M18 6h-6a3 3 0 0 0-3 3v10m0 0-4-4m4 4 4-4"
        />
      </svg>
      <span>today</span>
    </div>
  </td>

  <td className="px-8 py-4">10</td>

  <td className="px-8 py-4">
    <a
      className="text-blue-600 hover:underline"
      href="http://localhost/shreeniwash/duralux-php/"
      target="_blank"
      rel="noopener noreferrer"
    >
      Document
    </a>
  </td>

  <td className="px-8 py-4">9</td>

  <td className="px-8 py-4">4</td>

  <td className="px-8 py-4">2</td>

  <td className="px-8 py-4">2</td>

  <td className="px-8 py-4">
    <div className="flex items-center space-x-2">
      <div className="w-6 h-6 rounded bg-gray-400 text-white text-xs flex items-center justify-center font-bold">
        G
      </div>
      <span>General</span>
    </div>
  </td>

  <td className="px-8 py-4">-</td>
    <td className="px-8 py-4">223.178.208.239</td>
  <td className="px-8 py-4">Windows (10)</td>
  <td className="px-8 py-4">Chrome (137.0.0.0)</td>
  <td className="px-8 py-4">f2930696-7310-42e5-b195-0297c9088382</td>

</tr>









  </table>
</div>
      </div>

  
    </div>

    </>
    );
};





export default Browsing;
