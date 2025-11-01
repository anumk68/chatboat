import axios from "axios";
import { getAuthToken } from "../tokenapi/authtokenapi";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

/* ---------------------------------------------------
 🧩 Base URL
--------------------------------------------------- */
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://digirush.chat/api";

/* ---------------------------------------------------
 🔐 Get Auth Token (Fixed)
--------------------------------------------------- */
// ✅ This ensures correct token extraction from your localStorage
export const getAuthTokenFixed = () => {
  try {
    const user = localStorage.getItem("user");
    if (!user) return null;

    const parsed = JSON.parse(user);
    return parsed?.token || parsed?.access_token || null;
  } catch (error) {
    console.error("Error parsing token:", error);
    return null;
  }
};

/* ---------------------------------------------------
 🟢 Fetch Active Agents
--------------------------------------------------- */
export const fetchActiveAgents = async () => {
  const token = getAuthTokenFixed(); // ✅ use the fixed function

  if (!token) throw new Error("Authentication token not found. Please log in.");

  const response = await axios.get(`${API_BASE_URL}/user`, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
  });

  console.log("👤 User API Response:", response.data);

  // ✅ Validate response
  if (!response.data || !Array.isArray(response.data.user)) {
    console.warn("⚠️ Unexpected user data structure:", response.data);
    return [];
  }

  // ✅ Return only active agents
  return response.data.user.filter(
    (user) => user.role === "agent" && user.status === "active"
  );
};

/* ---------------------------------------------------
 🧩 React Query Hook — Get Active Agents
--------------------------------------------------- */
export const useActiveAgents = () => {
  return useQuery({
    queryKey: ["activeAgents"],
    queryFn: fetchActiveAgents,
    refetchInterval: 30000, // auto-refresh every 30s
    retry: 2,
  });
};

/* ---------------------------------------------------
 🔄 Update Agent Status (active/inactive)
--------------------------------------------------- */
export const updateAgentStatus = async ({ agentId, status }) => {
  const token = getAuthTokenFixed();
  if (!token) throw new Error("Authentication token missing");

  const payload = { user_id: agentId, status };

  const response = await axios.post(`${API_BASE_URL}/user/status`, payload, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (response.status === 200 && response.data.success) {
    console.log(`✅ Agent #${agentId} status updated to: ${status}`);
    return response.data;
  } else {
    throw new Error(response.data.message || "Failed to update agent status");
  }
};

/* ---------------------------------------------------
 🧩 React Query Mutation — Update Agent Status
--------------------------------------------------- */
export const useUpdateAgentStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateAgentStatus,
    onSuccess: (data) => {
      console.log("✅ Agent status updated successfully:", data);
      queryClient.invalidateQueries(["activeAgents"]); // refresh agent list
    },
    onError: (error) => {
      console.error("❌ Error updating agent status:", error.message);
    },
  });
};

/* ---------------------------------------------------
 👤 Assign Customer to Agent
--------------------------------------------------- */
export const assignCustomerToAgent = async ({
  chatbotId,
  agentName,
  customerName,
}) => {
  const token = getAuthTokenFixed();
  if (!token) throw new Error("Authentication token missing");

  const payload = { agent_name: agentName, customer_name: customerName };

  const response = await axios.post(
    `${API_BASE_URL}/${chatbotId}/assign-customer`,
    payload,
    {
      headers: { Authorization: `Bearer ${token}` },
    }
  );

  if (response.status === 200 && response.data.success) {
    console.log(`✅ ${customerName} assigned to ${agentName}`);
    return response.data;
  } else {
    throw new Error(response.data.message || "Failed to assign customer");
  }
};

/* ---------------------------------------------------
 🧩 React Query Mutation — Assign Customer
--------------------------------------------------- */
export const useAssignCustomer = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: assignCustomerToAgent,
    onSuccess: (data) => {
      console.log("✅ Customer assigned successfully:", data);
      queryClient.invalidateQueries(["activeAgents"]);
    },
    onError: (error) => {
      console.error("❌ Error assigning customer:", error.message);
    },
  });
};
