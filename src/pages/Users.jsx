import { useState } from 'react';
import UserTable from '../components/UserTable';

const Users = () => {
  const [searchTerm, setSearchTerm] = useState('');

  // Mock data - replace with API calls
  const users = [
    { id: 1, name: 'John Doe', email: 'john@example.com', lastActive: '2 hours ago', status: 'active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', lastActive: '1 day ago', status: 'active' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', lastActive: '1 week ago', status: 'inactive' },
  ];

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Users</h1>
        <div className="relative">
          <input
            type="text"
            placeholder="Search users..."
            className="pl-10 pr-4 py-2 border rounded-lg"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <svg className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>
      <UserTable users={filteredUsers} />
    </div>
  );
};

export default Users;