"use client";

import { useUsers } from "../hooks/useUsers";

export default function Home() {

  const { users, loading, error, loadUsers } = useUsers();


  return (
      <div className="p-8 space-y-4">
        <h1 className="text-2xl font-bold">User Explorer</h1>

        <button
          onClick={loadUsers}
          className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
        >
          Load Users
        </button>

        {loading && <p>Loading users...</p>}
        {error && <p className="text-red-600">{error}</p>}

        <ul className="space-y-2">
          {users?.map((user) => (
            <li key={user.id} className="p-4 rounded border">
              <p className="font-semibold">{user.name}</p>
              <p className="text-sm text-gray-600">{user.email}</p>
            </li>
          ))}
        </ul>
      </div>
    // <div>
    //   <div className="container mx-auto p-4 text-center bg-gray-100 rounded-lg shadow-md mt-10">
    //     <h1>Users Demo Application</h1>
    //   </div>
    // </div>
  );
}
