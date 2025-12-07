import { useEffect, useState } from "react";
import Header from "../components/Header";

type User = {
  id: number;
  name: string;
  email: string;
};

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    // Placeholder data
    setUsers([
      { id: 1, name: "Alice", email: "alice@example.com" },
      { id: 2, name: "Bob", email: "bob@example.com" },
    ]);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="max-w-6xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-6">👥 Users</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user) => (
            <div key={user.id} className="p-5 bg-white rounded-xl shadow hover:shadow-lg transition border border-gray-200">
              <h3 className="font-semibold">{user.name}</h3>
              <p className="text-gray-600">{user.email}</p>
            </div>
          ))}
          {users.length === 0 && <p className="text-gray-500 col-span-full text-center">No users found.</p>}
        </div>
      </div>
    </div>
  );
}
