import React, { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const chartData = {
  chats: [
    { day: "Tue", value: 0 },
    { day: "Wed", value: 0 },
    { day: "Thu", value: 0 },
    { day: "Fri", value: 0 },
    { day: "Sat", value: 0 },
    { day: "Sun", value: 0 },
    { day: "Mon", value: 6 },
  ],
  visitors: [
    { day: "Tue", value: 3 },
    { day: "Wed", value: 1 },
    { day: "Thu", value: 0 },
    { day: "Fri", value: 2 },
    { day: "Sat", value: 1 },
    { day: "Sun", value: 0 },
    { day: "Mon", value: 2 },
  ],
};

const BarChartCard = () => {
  const [metric, setMetric] = useState("chats");

  return (
    <div className="w-full p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div></div>
        <select
          value={metric}
          onChange={(e) => setMetric(e.target.value)}
          className=" rounded px-4 py-2 cursor-pointer text-sm border border-gray-200"
        >
          <option value="chats">Total Chats</option>
          <option value="visitors">Queued Visitors</option>
        </select>
      </div>

      {/* Chart */}
      <div className="h-64 cursor-pointer">
        <ResponsiveContainer width="100%" height="100%" className="cursor-pointer">
          <BarChart data={chartData[metric]} className="cursor-pointer">
            <CartesianGrid strokeDasharray="3 3"  className="cursor-pointer"/>
            <XAxis dataKey="day" className="cursor-pointer"/>
            <YAxis allowDecimals={false} className="cursor-pointer" />
            <Tooltip className="cursor-pointer"/>
            <Bar dataKey="value" fill="#3b82f6" className="cursor-pointer"/>
          </BarChart>
        </ResponsiveContainer >
      </div>
    </div>
  );
};

export default BarChartCard;
