import { useState, useRef } from "react";
import { Paperclip, Send, Smile } from "lucide-react";
import icon from "../assets/icon.png";

const MessageInput = ({ onSend }) => {
  const [message, setMessage] = useState("");
  const fileInputRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    onSend({ message, file: null });
    setMessage("");
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      onSend({ message: "", file });
      fileInputRef.current.value = null;
    }
  };

  return (
    <div className="w-full px-4 py-3 bg-[rgb(246,246,247)] border-t border-gray-200 ">
      <form onSubmit={handleSubmit}>
        <div className="flex items-center border border-gray-400 rounded-full px-3 py-1.5 bg-white shadow-sm">
          <button
            type="button"
            className="text-gray-600 hover:text-black p-1 mx-1 cursor-pointer"
          >
            <Smile size={18} />
          </button>

          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write a message..."
            className="flex-1 outline-none px-2 py-1 text-sm "
          />

          <button
            type="button"
            onClick={() => fileInputRef.current.click()}
            className="text-blue-600 hover:text-black p-1 mx-1 cursor-pointer"
            title="Attach file"
          >
            <Paperclip size={18} />
            <input
              ref={fileInputRef}
              type="file"
              onChange={handleFileChange}
              className="hidden"
            />
          </button>

          <button
            type="submit"
            className="text-blue-600 hover:text-blue-700 p-1 cursor-pointer"
            title="Send"
          >
            <Send size={18} />
          </button>
        </div>
      </form>

      <div className="flex items-center justify-center font-semibold text-xs text-gray-500 text-center py-2 gap-1">
        <span>Powered by</span>
        <img src={icon} alt="Digirush" className="w-4 h-4 rounded-full" />
        <span className="text-black">Digirush</span>
      </div>
    </div>
  );
};

export default MessageInput;
