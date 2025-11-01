import React, { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import socket from "../utilities/socket";


const Form = ({ onSubmit = () => {} }) => {
  const [formFields, setFormFields] = useState([]);
  const [infoText, setInfoText] = useState("");
  const [buttonText, setButtonText] = useState("Start Chat");
  const [formValues, setFormValues] = useState({});
  const [saving, setSaving] = useState(false);
  const [resolvedChatbotId, setResolvedChatbotId] = useState(null);
  const [userId, setUserId] = useState(null);
  const [formStatus, setFormStatus] = useState("enabled");
  const [loadingStatus, setLoadingStatus] = useState(true);

  // 🧩 Add theme + color states
  const [theme, setTheme] = useState("light");
  const [colors, setColors] = useState({
    primary_color: "#0088cc",
    secondary_color: "#ffffff",
  });

  const websiteURL = window.location.origin;

  const normalizeURL = (url) =>
    url
      ?.toLowerCase()
      .replace(/\/$/, "")
      .replace(/^https?:\/\//, "")
      .replace(/^www\./, "");

  // 🎨 Load chatbox colors + theme
  useEffect(() => {
    const loadTheme = async () => {
      try {
        const chatbotId =
          resolvedChatbotId || localStorage.getItem("chatbot_id");
        if (!chatbotId) return;

        const res = await axios.get(
          `https://digirush.chat/api/${chatbotId}/chatbox/color`
        );

        if (res.data.success && res.data.data) {
          const { primary_color, secondary_color, theme } = res.data.data;
          setColors({ primary_color, secondary_color });
          setTheme(theme || "light");

          localStorage.setItem("chat_theme", theme || "light");
          localStorage.setItem(
            "chat_colors",
            JSON.stringify({ primary_color, secondary_color })
          );
        } else {
          // fallback if API fails
          const storedTheme = localStorage.getItem("chat_theme");
          const storedColors = localStorage.getItem("chat_colors");
          if (storedTheme) setTheme(storedTheme);
          if (storedColors) setColors(JSON.parse(storedColors));
        }
      } catch (error) {
        console.error("❌ Error loading chatbox theme:", error);
        const storedTheme = localStorage.getItem("chat_theme");
        const storedColors = localStorage.getItem("chat_colors");
        if (storedTheme) setTheme(storedTheme);
        if (storedColors) setColors(JSON.parse(storedColors));
      }
    };
    loadTheme();
  }, [resolvedChatbotId]);

  // 🧠 Skip form if already chatting
  useEffect(() => {
    const existingChat = localStorage.getItem("chat_customer");
    if (existingChat) {
      const chatData = JSON.parse(existingChat);
      onSubmit?.(chatData);
    }
  }, [onSubmit]);

  // 🟢 Fetch chatbot ID
  useEffect(() => {
    const fetchChatbotId = async () => {
      try {
        const res = await axios.get(`https://digirush.chat/api/get-websites`);
        if (res.data.success && Array.isArray(res.data.data)) {
          const currentHost = normalizeURL(window.location.origin);
          const matchedBot = res.data.data.find(
            (bot) => normalizeURL(bot.website_url) === currentHost
          );

          if (matchedBot && matchedBot.status === "active") {
            setResolvedChatbotId(matchedBot.chatbot_id);
            setUserId(matchedBot.user_id);
            localStorage.setItem("chatbot_id", matchedBot.chatbot_id);
          } else {
            toast.error("No active chatbot found for this website.");
          }
        }
      } catch (err) {
        console.error("Failed to fetch chatbot ID:", err);
        toast.error("Unable to fetch chatbot configuration.");
      }
    };
    fetchChatbotId();
  }, []);

  // 🟣 Fetch form status
  useEffect(() => {
    const fetchFormStatus = async () => {
      try {
        const chatbotId =
          resolvedChatbotId || localStorage.getItem("chatbot_id");
        if (!chatbotId) return;

        const res = await axios.get(`https://digirush.chat/api/form-status`, {
          params: { chatbot_id: chatbotId },
        });

        let status = "enabled";
        if (res.data?.data && Array.isArray(res.data.data)) {
          const found = res.data.data.find(
            (item) => item.chatbot_id === chatbotId
          );
          if (found) status = found.status;
        } else if (res.data?.status) {
          status = res.data.status;
        }

        setFormStatus(status);
      } catch (err) {
        console.error("Error fetching form status:", err);
        toast.error("Failed to check form status from server.");
      } finally {
        setLoadingStatus(false);
      }
    };
    if (resolvedChatbotId) fetchFormStatus();
  }, [resolvedChatbotId]);

  // 🟤 Fetch form fields
  useEffect(() => {
    const fetchFormFields = async () => {
      if (!resolvedChatbotId) return;
      try {
        const res = await axios.get(
          `https://digirush.chat/api/${resolvedChatbotId}/prechat`
        );
        if (res.data.success && res.data.data) {
          const { info, button_text, fields } = res.data.data;
          setInfoText(info || "");
          setButtonText(button_text || "Start Chat");
          setFormFields(
            fields?.length
              ? fields
              : [
                  { id: "name", label: "Name", type: "text", required: true },
                  {
                    id: "email",
                    label: "Email",
                    type: "email",
                    required: true,
                  },
                ]
          );
        } else {
          setFormFields([
            { id: "name", label: "Name", type: "text", required: true },
            { id: "email", label: "Email", type: "email", required: true },
          ]);
        }
      } catch (err) {
        console.error("Error fetching prechat form fields:", err);
        toast.error("Failed to load prechat fields.");
      }
    };
    fetchFormFields();
  }, [resolvedChatbotId]);

  // ⚙️ Auto-start if disabled
  useEffect(() => {
    if (!loadingStatus && formStatus === "disabled" && resolvedChatbotId) {
      const autoPayload = {
        chatbot_id: resolvedChatbotId,
        user_id: userId,
        temp_user_id: "temp_" + Date.now(),
      };
      localStorage.setItem("chat_customer", JSON.stringify(autoPayload));
      toast.info("Chat started automatically!");
      setTimeout(() => onSubmit?.(autoPayload), 500);
    }
  }, [formStatus, loadingStatus, resolvedChatbotId, onSubmit, userId]);

  const handleChange = (fieldId, value) => {
    setFormValues((prev) => ({ ...prev, [fieldId]: value }));
  };

  // 🧾 Handle submit
  const handleStartChat = async (e) => {
    e.preventDefault();
    if (!resolvedChatbotId) {
      toast.error("Chatbot ID not found. Please refresh and try again.");
      return;
    }

    const missingRequired = formFields.some(
      (f) => f.required && !formValues[f.id]
    );
    if (missingRequired) {
      toast.warn("Please fill all required fields.");
      return;
    }

    try {
      setSaving(true);

      const payload = {
        chatbot_id: resolvedChatbotId,
        user_id: userId,
        name: formValues.name,
        email: formValues.email,
        website_url: websiteURL,
        status: "active",
        info: infoText,
        temp_user_id: "temp_" + Date.now(),
        responses: formFields.map((f) => ({
          label: f.label,
          type: f.type,
          value: formValues[f.id] || "",
        })),
      };

      const res = await axios.post(
        `https://digirush.chat/api/${resolvedChatbotId}/prechat`,
        payload
      );

      if (res.data?.success) {
        localStorage.setItem("chat_customer", JSON.stringify(payload));
        toast.success("Chat started successfully!");
        onSubmit?.(payload);

        socket.emit("customer_online", {
          chatbot_id: resolvedChatbotId,
          temp_user_id: payload.temp_user_id,
          name: formValues.name,
          email: formValues.email,
        });
      } else {
        toast.error(res.data?.message || "Error starting chat.");
      }
    } catch (err) {
      console.error("Error starting chat:", err);
      toast.error("Server error occurred!");
    } finally {
      setSaving(false);
    }
  };

  if (loadingStatus)
    return (
      <div className="flex justify-center items-center h-full text-gray-600">
        Loading chat form...
      </div>
    );

  if (formStatus === "disabled") return null;

  // 🎨 Apply theme styles dynamically
  const bgColor = theme === "dark" ? "bg-gray-900" : "bg-white";
  const textColor = theme === "dark" ? "text-white" : "text-gray-900";
  const inputBg =
    theme === "dark" ? "bg-gray-800 text-white" : "bg-gray-50 text-gray-900";
  const borderColor = theme === "dark" ? "border-gray-700" : "border-gray-300";

  return (
    <div
      className={`flex items-center justify-center w-full h-full ${bgColor} ${textColor}`}
    >
      <div
        className={`w-4/5 max-w-sm ${bgColor} p-6 rounded-lg shadow-md border ${borderColor}`}
      >
        <form onSubmit={handleStartChat}>
          {infoText && (
            <p
              className={`text-sm mb-4 ${textColor}`}
              dangerouslySetInnerHTML={{ __html: infoText }}
            />
          )}

          {formFields.map((field, index) => (
            <div key={index} className="mb-4">
              <label className={`block mb-1 text-sm font-medium ${textColor}`}>
                {field.label} {field.required && "*"}
              </label>

              {field.type === "dropdown" ? (
                <select
                  className={`${inputBg} border ${borderColor} rounded-md block w-full p-2.5`}
                  value={formValues[field.id] || ""}
                  onChange={(e) => handleChange(field.id, e.target.value)}
                  required={field.required}
                >
                  <option value="">Select {field.label}</option>
                  {field.options?.map((opt, i) => (
                    <option key={i} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  type={field.type || "text"}
                  className={`${inputBg} border ${borderColor} rounded-md block w-full p-2.5`}
                  placeholder={field.placeholder || `Enter ${field.label}`}
                  value={formValues[field.id] || ""}
                  onChange={(e) => handleChange(field.id, e.target.value)}
                  required={field.required}
                />
              )}
            </div>
          ))}

          <button
            type="submit"
            disabled={saving}
            className={`w-full font-medium rounded-md px-5 py-2.5 transition`}
            style={{
              backgroundColor: saving ? "#ccc" : colors.primary_color,
              color: colors.secondary_color,
            }}
          >
            {saving ? "Saving..." : buttonText}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Form;
