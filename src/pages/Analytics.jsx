import { useState } from 'react';
import AnalyticsChart from '../components/AnalyticsChart';

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('week');

  // Mock data - replace with API calls
  const messageData = {
    week: [65, 59, 80, 81, 56, 55, 40],
    month: [28, 48, 40, 19, 86, 27, 90, 20, 45, 65, 32, 78, 56, 34, 67, 45, 78, 56, 34, 67, 45, 78, 56, 34, 67, 45, 78, 56, 34, 67],
    year: [100, 200, 150, 300, 250, 400, 350, 500, 450, 600, 550, 700],
  };

  const userData = {
    week: [10, 15, 12, 18, 20, 25, 30],
    month: [50, 60, 55, 70, 80, 75, 90, 100, 95, 110, 120, 115, 130, 140, 135, 150, 145, 160, 155, 170, 165, 180, 175, 190, 185, 200, 195, 210, 205, 220],
    year: [500, 600, 700, 800, 900, 1000, 1100, 1200, 1300, 1400, 1500, 1600],
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Analytics</h1>
        <div className="flex space-x-2">
          <button
            onClick={() => setTimeRange('week')}
            className={`px-4 py-2 rounded-lg ${timeRange === 'week' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700'}`}
          >
            Week
          </button>
          <button
            onClick={() => setTimeRange('month')}
            className={`px-4 py-2 rounded-lg ${timeRange === 'month' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700'}`}
          >
            Month
          </button>
          <button
            onClick={() => setTimeRange('year')}
            className={`px-4 py-2 rounded-lg ${timeRange === 'year' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700'}`}
          >
            Year
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-4">Messages</h2>
          <AnalyticsChart data={messageData[timeRange]} color="indigo" />
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold mb-4">Users</h2>
          <AnalyticsChart data={userData[timeRange]} color="green" />
        </div>
      </div>
    </div>
  );
};

export default Analytics;