import React, { useState, useEffect } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import {
  useActiveAgents,
  useUpdateAgentStatus,
} from "../../api/users/userapi";
import { getAuthToken } from "../../api/tokenapi/authtokenapi.js";

const AssignCustomers = () => {
  const [selectedAgent, setSelectedAgent] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [assignedPairs, setAssignedPairs] = useState([]);
  const [onlineCustomers, setOnlineCustomers] = useState([]);
  const [chatbotId, setChatbotId] = useState(null);
  const [socket, setSocket] = useState(null);
  const [isConnected, setIsConnected] = useState(false);

  const { data: agents = [], isLoading, isError, error } = useActiveAgents();
  const { mutate } = useUpdateAgentStatus();

  const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL ||
    "http://localhost/chatbot/public/api";
  const SOCKET_URL =
    import.meta.env.VITE_SOCKET_URL || "http://localhost:6001";

  /* -------------------- Normalize URL -------------------- */
  const normalize = (url) =>
    url
      ?.toLowerCase()
      ?.replace(/\/$/, "")
      ?.replace(/^https?:\/\//, "")
      ?.replace(/^www\./, "");

  /* -------------------- Fetch Chatbot ID -------------------- */
  useEffect(() => {
    const fetchChatbotId = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/get-websites`);
        if (res.data.success && Array.isArray(res.data.data)) {
          const current = normalize(window.location.origin);
          const match = res.data.data.find(
            (bot) =>
              normalize(bot.website_url) === current &&
              bot.status === "active"
          );
          if (match) {
            setChatbotId(match.chatbot_id);
            localStorage.setItem("chatbot_id", match.chatbot_id);
            console.log("✅ Chatbot ID:", match.chatbot_id);
          }
        }
      } catch (err) {
        console.error("❌ Failed to fetch chatbot ID:", err);
      }
    };
    fetchChatbotId();
  }, []);

  /* -------------------- Setup Socket.io -------------------- */
  useEffect(() => {
    if (!chatbotId) return;

    const socketInstance = io(SOCKET_URL, {
      transports: ["websocket"],
      reconnectionAttempts: 5,
      reconnectionDelay: 2000,
    });

    setSocket(socketInstance);

    socketInstance.on("connect", () => {
      console.log("🟢 Connected to socket:", socketInstance.id);
      setIsConnected(true);

      // Join chatbot room
      socketInstance.emit("join_chatbot", { chatbot_id: chatbotId });
    });

    socketInstance.on("disconnect", () => {
      console.log("🔴 Disconnected from socket server");
      setIsConnected(false);
    });

    // 🔊 Listen for online/offline customer updates
    socketInstance.on("customer_status_update", (data) => {
      console.log("📡 Customer status update:", data);
      const { chatbot_id, temp_user_id, name, email, status } = data;
      if (chatbot_id !== chatbotId) return;

      setOnlineCustomers((prev) => {
        if (status === "offline") {
          return prev.filter((c) => c.temp_user_id !== temp_user_id);
        }

        const exists = prev.find((c) => c.temp_user_id === temp_user_id);
        if (exists) {
          return prev.map((c) =>
            c.temp_user_id === temp_user_id
              ? { ...c, status: "online" }
              : c
          );
        } else {
          return [
            ...prev,
            { temp_user_id, name, email, status: "online" },
          ];
        }
      });
    });

    return () => {
      socketInstance.disconnect();
    };
  }, [chatbotId]);

  /* -------------------- Initial Fetch from Node API -------------------- */
  useEffect(() => {
    if (!chatbotId) return;

    const fetchOnline = async () => {
      try {
        const res = await axios.get(
          `${SOCKET_URL}/online-customers/${chatbotId}`
        );
        if (res.data.success) {
          setOnlineCustomers(res.data.online || []);
          console.log("✅ Initial online customers:", res.data.online);
        }
      } catch (err) {
        console.error("❌ Failed to fetch online customers:", err);
      }
    };

    fetchOnline();
  }, [chatbotId]);

  /* -------------------- Assign Customer to Agent -------------------- */
  const handleAssign = async () => {
    if (!selectedAgent || !selectedCustomer) {
      alert("Please select both agent and customer!");
      return;
    }

    const selectedAgentObj = agents.find((a) => a.name === selectedAgent);
    const selectedCustomerObj = onlineCustomers.find(
      (c) => c.temp_user_id === selectedCustomer
    );

    if (!selectedAgentObj?.id || !selectedCustomerObj?.temp_user_id) {
      alert("Missing required agent or customer details.");
      return;
    }

    const token = getAuthToken();
    const headers = token ? { Authorization: `Bearer ${token}` } : {};

    try {
      await axios.post(
        `${API_BASE_URL}/${chatbotId}/assign-agent`,
        {
          chatbot_id: chatbotId,
          temp_user_id: selectedCustomerObj.temp_user_id,
          agent_id: selectedAgentObj.id,
        },
        { headers }
      );

      alert(`✅ ${selectedCustomerObj.name} assigned to ${selectedAgent}`);

      const time = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });

      setAssignedPairs((prev) => [
        ...prev,
        {
          agent: selectedAgent,
          customer: selectedCustomerObj.name,
          time,
        },
      ]);

      setSelectedAgent("");
      setSelectedCustomer("");
    } catch (err) {
      console.error("❌ Assign failed:", err.response?.data || err.message);
      alert("Failed to assign customer.");
    }
  };

  /* -------------------- UI -------------------- */
  if (isLoading) return <div className="p-4">Loading agents...</div>;
  if (isError)
    return <div className="p-4 text-red-600">Error: {error.message}</div>;

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
        Assign Customers to Agents ({chatbotId || "Loading..."})
      </h1>

      <p className="text-center mb-4">
        Socket Status:{" "}
        <span
          className={isConnected ? "text-green-600" : "text-red-600"}
        >
          {isConnected ? "Connected" : "Disconnected"}
        </span>
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Agents List */}
        <div className="bg-white p-4 rounded-2xl shadow-md">
          <h2 className="text-lg font-semibold mb-4 text-blue-600">
            Agents
          </h2>
          <ul className="space-y-2">
            {agents.length === 0 ? (
              <li className="text-gray-500">No agents available</li>
            ) : (
              agents.map((agent) => (
                <li
                  key={agent.id}
                  className="p-2 bg-blue-50 rounded-lg border border-blue-200 flex justify-between items-center"
                >
                  <span>{agent.name}</span>
                  <button
                    onClick={() =>
                      mutate({
                        agentId: agent.id,
                        status:
                          agent.status === "active"
                            ? "inactive"
                            : "active",
                      })
                    }
                    className={`ml-4 px-2 py-1 rounded-lg text-white ${
                      agent.status === "active"
                        ? "bg-red-500 hover:bg-red-600"
                        : "bg-green-500 hover:bg-green-600"
                    }`}
                  >
                    {agent.status === "active"
                      ? "Deactivate"
                      : "Activate"}
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>

        {/* Online Customers (Real-Time) */}
        <div className="bg-white p-4 rounded-2xl shadow-md">
          <h2 className="text-lg font-semibold mb-4 text-green-600">
            Online Customers (Real-Time)
          </h2>
          <ul className="space-y-2">
            {onlineCustomers.length === 0 ? (
              <li className="text-gray-500">No customers online</li>
            ) : (
              onlineCustomers.map((c) => (
                <li
                  key={c.temp_user_id}
                  className="p-2 bg-green-50 border border-green-300 rounded-lg flex justify-between items-center"
                >
                  <span>
                    {c.name || c.temp_user_id}
                    <br />
                    <small className="text-gray-500">
                      {c.email || "unknown"}
                    </small>
                  </span>
                  <span className="text-green-600 text-sm">
                    ● Online
                  </span>
                </li>
              ))
            )}
          </ul>
        </div>

        {/* Manual Assignment */}
        <div className="bg-white p-4 rounded-2xl shadow-md">
          <h2 className="text-lg font-semibold mb-4 text-purple-600">
            Manual Assignment
          </h2>

          <select
            value={selectedAgent}
            onChange={(e) => setSelectedAgent(e.target.value)}
            className="p-2 border rounded-lg mb-4 w-full"
          >
            <option value="">Select Agent</option>
            {agents.map((a) => (
              <option key={a.id} value={a.name}>
                {a.name}
              </option>
            ))}
          </select>

          <select
            value={selectedCustomer}
            onChange={(e) => setSelectedCustomer(e.target.value)}
            className="p-2 border rounded-lg mb-4 w-full"
          >
            <option value="">Select Customer</option>
            {onlineCustomers.map((c) => (
              <option key={c.temp_user_id} value={c.temp_user_id}>
                {c.name || c.temp_user_id}
              </option>
            ))}
          </select>

          <button
            onClick={handleAssign}
            disabled={!selectedAgent || !selectedCustomer}
            className="bg-purple-500 hover:bg-purple-600 text-white py-2 px-4 rounded-lg w-full"
          >
            Assign
          </button>
        </div>
      </div>
    </div>
  );
};

export default AssignCustomers;
