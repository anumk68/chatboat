import React, { useState, useRef, useEffect } from "react";
import EmojiPicker from "emoji-picker-react";
import { User } from "lucide-react";
import {
  sendMessage,
  createConversation,
  getMessages,
  getConversations,
} from "../../api/chatapi/api";
import { useSelector } from "react-redux";

const AgentChats = () => {
  const [rightCollapsed, setRightCollapsed] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [messages, setMessages] = useState([]);
  const [conversations, setConversations] = useState([]);
  const [activeConversation, setActiveConversation] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef();

  // Get user from Redux store
  const user = useSelector((state) => state.auth.user);

  // Check if user is authenticated
  useEffect(() => {
    if (!user) {
      setError("Please login to access chats");
      return;
    }
    fetchConversations();
  }, [user]);

  // Fetch messages when active conversation changes
  useEffect(() => {
    if (activeConversation && user) {
      fetchMessages(activeConversation.id);
    }
  }, [activeConversation, user]);

  const fetchConversations = async () => {
    if (!user) {
      setError("User not authenticated");
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      // Try to get existing conversations first
      try {
        const conversationsResponse = await getConversations();
        if (
          conversationsResponse.success &&
          conversationsResponse.data &&
          conversationsResponse.data.length > 0
        ) {
          const formattedConversations = conversationsResponse.data.map(
            (conv) => ({
              id: conv.id,
              user_id: conv.user_two || conv.user_id || 1,
              created_at: conv.created_at,
              updated_at: conv.updated_at,
              customer_name: `Customer ${conv.id}`,
              last_message: "Start a conversation",
            })
          );

          setConversations(formattedConversations);
          setActiveConversation(formattedConversations[0]);
          return;
        }
      } catch (error) {
        console.log(
          "No existing conversations found, creating new one...",
          error.message
        );
      }

      // Create a new conversation as fallback
      const conversationResponse = await createConversation(1);

      if (conversationResponse.success) {
        const conversationData = {
          id: conversationResponse.data.id,
          user_id: conversationResponse.data.user_two || 1,
          created_at: conversationResponse.data.created_at,
          updated_at: conversationResponse.data.updated_at,
          customer_name: "Example Customer",
          last_message: "Hi there! 👋 How can I help you today?",
        };

        setConversations([conversationData]);
        setActiveConversation(conversationData);
      }
    } catch (error) {
      console.error("Error fetching conversations:", error);
      setError(error.message);

      // Create a mock conversation for demo purposes
      const fallbackConversation = {
        id: 3,
        user_id: 1,
        customer_name: "Example Customer",
        last_message: "Hi there! 👋 How can I help you today?",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      setConversations([fallbackConversation]);
      setActiveConversation(fallbackConversation);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchMessages = async (conversationId) => {
    if (!user) return;

    try {
      setIsLoading(true);
      setError(null);

      const response = await getMessages(conversationId);

      if (response.success && response.data) {
        const formattedMessages = response.data.map((msg) => ({
          id: msg.id,
          text: msg.message,
          fromUser: msg.sender_id !== (user?.id || 2),
          sender: msg.sender,
          createdAt: msg.created_at,
        }));
        setMessages(formattedMessages);
      } else {
        // Add welcome message if no messages
        if (messages.length === 0) {
          setMessages([
            {
              id: 1,
              text: "Welcome! How can I help you today?",
              fromUser: false,
              sender: { name: "Support Agent" },
              createdAt: new Date().toISOString(),
            },
          ]);
        }
      }
    } catch (error) {
      console.error("Error fetching messages:", error);
      // Don't set error for messages fetch, just show welcome message
      if (messages.length === 0) {
        setMessages([
          {
            id: 1,
            text: "Welcome! How can I help you today?",
            fromUser: false,
            sender: { name: "Support Agent" },
            createdAt: new Date().toISOString(),
          },
        ]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = async () => {
    if (!chatInput.trim() && !selectedFile) return;
    if (!activeConversation || !user) {
      setError("No active conversation or user not authenticated");
      return;
    }

    const messageToSend = chatInput.trim();
    if (!messageToSend) return;

    try {
      setIsLoading(true);
      setError(null);

      // Send message via API
      const response = await sendMessage(activeConversation.id, messageToSend);

      if (response.success) {
        // Add the sent message to local state
        const newMessage = {
          id: response.data.id,
          text: response.data.message,
          fromUser: false,
          sender: response.data.sender,
          createdAt: response.data.created_at,
          file: selectedFile,
        };

        setMessages((prev) => [...prev, newMessage]);
        setChatInput("");
        setSelectedFile(null);
        setShowEmojiPicker(false);

        // Update conversation last message
        setConversations((prev) =>
          prev.map((conv) =>
            conv.id === activeConversation.id
              ? { ...conv, last_message: messageToSend }
              : conv
          )
        );
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setError(`Failed to send message: ${error.message}`);

      // Add message locally even if API fails (for demo)
      const localMessage = {
        id: Date.now(),
        text: messageToSend,
        fromUser: false,
        sender: { name: user?.name || "Agent" },
        createdAt: new Date().toISOString(),
        file: selectedFile,
      };
      setMessages((prev) => [...prev, localMessage]);
      setChatInput("");
      setSelectedFile(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEmojiSelect = (emojiObject) => {
    setChatInput((prev) => prev + emojiObject.emoji);
  };

  const handleConversationSelect = (conversation) => {
    setActiveConversation(conversation);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      // Auto-send file or add to message
      setChatInput((prev) => prev + ` [File: ${file.name}]`);
    }
  };

  if (!user) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50">
        <div className="text-center p-8">
          <div className="text-6xl mb-4">🔒</div>
          <h3 className="text-2xl font-semibold text-gray-800 mb-4">
            Authentication Required
          </h3>
          <p className="text-gray-600 text-lg">
            Please login to access the chat dashboard
          </p>
        </div>
      </div>
    );
  }

  return (
    <section className="flex-1 flex h-full text-sm text-gray-800 overflow-hidden bg-white">
      {/* Error Display */}
      {error && (
        <div className="fixed top-4 right-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded z-50 shadow-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <svg
                className="w-5 h-5 mr-2"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="font-medium">Error</span>
            </div>
            <button
              onClick={() => setError(null)}
              className="ml-4 text-red-700 hover:text-red-900 font-bold text-lg"
            >
              ×
            </button>
          </div>
          <p className="mt-1 text-sm">{error}</p>
        </div>
      )}

      {/* Left Panel - Conversations List */}
      <div className="w-1/4 border-r border-gray-200 flex flex-col bg-white">
        <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-white">
          <h3 className="text-gray-800 font-semibold text-lg">Chats</h3>
          <button
            onClick={fetchConversations}
            disabled={isLoading}
            className="text-blue-600 hover:text-blue-800 text-sm font-medium disabled:opacity-50"
          >
            Refresh
          </button>
        </div>
        <div className="p-4 border-b border-gray-200 text-sm text-gray-600 flex justify-between items-center bg-gray-50">
          <span className="font-medium cursor-pointer">
            My chats ({conversations.length})
          </span>
          <div className="flex items-center cursor-pointer">
            <span>Newest</span>
            <svg
              className="w-4 h-4 ml-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {isLoading && conversations.length === 0 ? (
            <div className="flex justify-center items-center p-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : conversations.length > 0 ? (
            conversations.map((conversation) => (
              <div
                key={conversation.id}
                className={`flex items-center p-4 border-b border-gray-200 cursor-pointer transition-colors ${
                  activeConversation?.id === conversation.id
                    ? "bg-blue-50 border-blue-200"
                    : "hover:bg-gray-50"
                }`}
                onClick={() => handleConversationSelect(conversation)}
              >
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold mr-3 flex-shrink-0">
                  {conversation.customer_name?.charAt(0) || "C"}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-800 truncate">
                    {conversation.customer_name || "Customer"}
                  </p>
                  <p className="text-sm text-gray-600 truncate">
                    {conversation.last_message || "Start a conversation"}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {new Date(conversation.created_at).toLocaleDateString()}
                  </p>
                </div>
                {activeConversation?.id === conversation.id && (
                  <div className="w-2 h-2 bg-blue-500 rounded-full ml-2 flex-shrink-0"></div>
                )}
              </div>
            ))
          ) : (
            <div className="p-8 text-center text-gray-500">
              <div className="text-4xl mb-4">💬</div>
              <p>No conversations found</p>
              <button
                onClick={fetchConversations}
                className="mt-4 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium"
              >
                Create Conversation
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Chat Panel */}
      <div className={`flex flex-col ${rightCollapsed ? "w-full" : "w-2/4"}`}>
        <div className="p-4 border-b border-gray-200 flex justify-between items-center bg-white">
          <div className="flex items-center">
            <h3 className="text-gray-800 font-semibold text-lg mr-3">
              {activeConversation
                ? `Conversation #${activeConversation.id}`
                : "Select a conversation"}
            </h3>
            {activeConversation && (
              <span className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">
                {activeConversation.customer_name || "Customer"}
              </span>
            )}
          </div>
          {activeConversation && (
            <div className="flex items-center space-x-2">
              <span
                className={`text-xs px-2 py-1 rounded ${
                  isLoading
                    ? "bg-yellow-100 text-yellow-800"
                    : "bg-green-100 text-green-800"
                }`}
              >
                {isLoading ? "Loading..." : "Online"}
              </span>
            </div>
          )}
        </div>

        {/* Messages */}
        <div className="flex-1 p-6 overflow-y-auto bg-gray-50">
          {!activeConversation ? (
            <div className="flex items-center justify-center h-full text-gray-500">
              <div className="text-center">
                <div className="text-6xl mb-4">💬</div>
                <h3 className="text-xl font-semibold mb-2">
                  No Conversation Selected
                </h3>
                <p>
                  Select a conversation from the left panel to start chatting
                </p>
              </div>
            </div>
          ) : isLoading && messages.length === 0 ? (
            <div className="flex justify-center items-center h-20">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <span className="ml-3 text-gray-600">Loading messages...</span>
            </div>
          ) : (
            <div className="space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.fromUser ? "justify-start" : "justify-end"
                  }`}
                >
                  <div
                    className={`flex flex-col max-w-[70%] ${
                      msg.fromUser ? "items-start" : "items-end"
                    }`}
                  >
                    {msg.fromUser && (
                      <span className="text-xs text-gray-500 mb-1 ml-1">
                        {msg.sender?.name || "Customer"}
                      </span>
                    )}
                    <div
                      className={`p-3 rounded-lg shadow-sm ${
                        msg.fromUser
                          ? "bg-white border border-gray-200 text-gray-800 rounded-bl-none"
                          : "bg-blue-600 text-white rounded-br-none"
                      }`}
                    >
                      <p className="text-sm break-words">{msg.text}</p>
                      {msg.file && (
                        <div className="mt-2 p-2 bg-gray-100 rounded border">
                          <div className="flex items-center">
                            <span className="text-lg mr-2">📎</span>
                            <span className="text-sm text-gray-600">
                              {msg.file.name}
                            </span>
                          </div>
                        </div>
                      )}
                      <p
                        className={`text-xs mt-2 ${
                          msg.fromUser ? "text-gray-500" : "text-blue-100"
                        }`}
                      >
                        {new Date(msg.createdAt).toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-gray-200 bg-white">
          {activeConversation ? (
            <>
              <div className="relative mb-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  disabled={isLoading}
                  className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                />
                {showEmojiPicker && (
                  <div className="absolute bottom-12 left-0 z-50">
                    <EmojiPicker
                      onEmojiClick={handleEmojiSelect}
                      width={300}
                      height={400}
                    />
                  </div>
                )}
              </div>

              {/* File Preview */}
              {selectedFile && (
                <div className="mb-2 p-2 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <span className="text-blue-600 mr-2">📎</span>
                      <span className="text-sm text-blue-800">
                        {selectedFile.name}
                      </span>
                    </div>
                    <button
                      onClick={() => setSelectedFile(null)}
                      className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              )}

              {/* Controls */}
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isLoading}
                    className="text-gray-600 hover:text-gray-800 cursor-pointer disabled:opacity-50 transition-colors p-2 rounded-lg hover:bg-gray-100"
                    title="Attach file"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                      />
                    </svg>
                  </button>
                  <input
                    type="file"
                    ref={fileInputRef}
                    hidden
                    onChange={handleFileSelect}
                  />

                  <button
                    className="text-gray-600 hover:text-gray-800 cursor-pointer disabled:opacity-50 transition-colors p-2 rounded-lg hover:bg-gray-100"
                    onClick={() => setShowEmojiPicker((prev) => !prev)}
                    disabled={isLoading}
                    title="Emoji"
                  >
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </button>
                </div>

                <button
                  onClick={handleSend}
                  disabled={!chatInput.trim() || isLoading}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Sending...
                    </>
                  ) : (
                    <>
                      <svg
                        className="w-4 h-4 mr-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                        />
                      </svg>
                      Send
                    </>
                  )}
                </button>
              </div>
            </>
          ) : (
            <div className="text-center text-gray-500 py-4">
              <p>Select a conversation to start messaging</p>
            </div>
          )}
        </div>
      </div>

      {/* Right Panel */}
      <div
        className={`transition-all duration-300 ${
          rightCollapsed ? "w-16" : "w-1/4"
        } border-l border-gray-200 flex flex-col bg-white`}
      >
        <div className="p-4 border-b border-gray-200 flex justify-between items-center">
          <div
            className="w-8 h-8 rounded-full cursor-pointer border border-gray-300 flex items-center justify-center hover:bg-gray-50 transition-colors"
            onClick={() => setRightCollapsed(false)}
            title="User Info"
          >
            <User size={16} className="text-gray-600" />
          </div>
          {!rightCollapsed && (
            <button
              onClick={() => setRightCollapsed(true)}
              className="text-gray-500 hover:text-gray-700 transition-colors p-1 rounded hover:bg-gray-100"
              title="Collapse"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          )}
        </div>

        {!rightCollapsed && activeConversation && (
          <div className="p-4 flex-1 overflow-y-auto">
            <h4 className="font-semibold mb-4 text-gray-800 text-lg">
              Conversation Details
            </h4>
            <div className="space-y-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-600 font-medium text-sm mb-1">ID</p>
                <p className="text-gray-800 font-mono">
                  {activeConversation.id}
                </p>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-600 font-medium text-sm mb-1">
                  Customer
                </p>
                <p className="text-gray-800">
                  {activeConversation.customer_name || "Unknown Customer"}
                </p>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-600 font-medium text-sm mb-1">
                  Created
                </p>
                <p className="text-gray-800">
                  {new Date(activeConversation.created_at).toLocaleDateString()}
                </p>
                <p className="text-gray-600 text-xs">
                  {new Date(activeConversation.created_at).toLocaleTimeString()}
                </p>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-600 font-medium text-sm mb-1">
                  Messages
                </p>
                <p className="text-gray-800 text-xl font-semibold">
                  {messages.length}
                </p>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-600 font-medium text-sm mb-1">Status</p>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                  <span className="text-green-700 text-sm">Active</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-6">
              <h5 className="font-semibold mb-3 text-gray-800">
                Quick Actions
              </h5>
              <div className="space-y-2">
                <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors text-sm">
                  Mark as Resolved
                </button>
                <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors text-sm">
                  Assign to Agent
                </button>
                <button className="w-full text-left p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors text-sm">
                  Add Notes
                </button>
              </div>
            </div>
          </div>
        )}

        {!rightCollapsed && !activeConversation && (
          <div className="p-4 flex-1 flex items-center justify-center">
            <div className="text-center text-gray-500">
              <div className="text-4xl mb-2">ℹ️</div>
              <p className="text-sm">Select a conversation to view details</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default AgentChats;
