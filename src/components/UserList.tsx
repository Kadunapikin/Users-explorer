"use client";

import { useUsers } from "../hooks/useUsers";

export const UserList = () => {
  const { users, loadUsers, loading } = useUsers();

  return (
    <div className="space-y-2">
      <button
        onClick={loadUsers}
        className="px-3 py-1 bg-green-600 text-white rounded"
      >
        Refresh Users
      </button>

      {loading && <p>Loading...</p>}

      {users?.map((u) => (
        <div key={u.id} className="border rounded p-2">
          {u.name}
        </div>
      ))}
    </div>
  );
};
