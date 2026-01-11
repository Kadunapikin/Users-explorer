"use client";

import { useState, useCallback } from "react";
import { fetchUsers, User } from "../services/users.service";
export const useUsers = () => {
  const [users, setUsers] = useState<User[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadUsers = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await fetchUsers();
      setUsers(data);
    } catch (err) {
      setError("Unable to load users");
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    users,
    loading,
    error,
    loadUsers,
  };
};
