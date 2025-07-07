// import { useState } from 'react';
// import ConversationList from '../components/ConversationList';

// const Conversations = () => {
//   const [searchTerm, setSearchTerm] = useState('');

//   // Mock data - replace with API calls
//   const conversations = [
//     { id: 1, user: 'John Doe', lastMessage: 'How do I reset my password?', time: '10:30 AM', status: 'active' },
//     { id: 2, user: 'Jane Smith', lastMessage: 'Thanks for your help!', time: 'Yesterday', status: 'resolved' },
//     { id: 3, user: 'Bob Johnson', lastMessage: 'I need more information', time: '2 days ago', status: 'pending' },
//   ];

//   const filteredConversations = conversations.filter(conv => 
//     conv.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     conv.lastMessage.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <div className="p-6">
//       <div className="flex justify-between items-center mb-6">
//         <h1 className="text-2xl font-bold">Conversations</h1>
//         <div className="relative">
//           <input
//             type="text"
//             placeholder="Search conversations..."
//             className="pl-10 pr-4 py-2 border rounded-lg"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//           />
//           <svg className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
//             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//           </svg>
//         </div>
//       </div>
//       <ConversationList conversations={filteredConversations} />
//     </div>
//   );
// };

// export default Conversations;






import { useState, useEffect } from 'react';
import ConversationList from '../components/ConversationList';
import { getConversations } from '../api/chatbotAdminApi';

const Conversations = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchConversations = async () => {
      try {
        const data = await getConversations();
        setConversations(data);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchConversations();
  }, []);

  const filteredConversations = conversations.filter(conv => 
    conv.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
    conv.lastMessage.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="p-6">Loading...</div>;
  if (error) return <div className="p-6 text-red-500">Error: {error}</div>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Conversations</h1>
        <div className="relative">
          <input
            type="text"
            placeholder="Search conversations..."
            className="pl-10 pr-4 py-2 border rounded-lg"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <svg className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>
      <ConversationList conversations={filteredConversations} />
    </div>
  );
};
export default Conversations;