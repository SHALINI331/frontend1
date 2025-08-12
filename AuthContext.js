import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext(null);

const LOCAL_STORAGE_KEYS = {
  user: 'hotel_app_auth_user',
  users: 'hotel_app_registered_users'
};

function getStoredUsers() {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEYS.users);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function setStoredUsers(users) {
  localStorage.setItem(LOCAL_STORAGE_KEYS.users, JSON.stringify(users));
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEYS.user);
      if (raw) setCurrentUser(JSON.parse(raw));
    } catch {}
  }, []);

  const login = (email, password, role) => {
    // Demo credentials: admin and any registered users
    if (role === 'admin') {
      if (email === 'admin@example.com' && password === 'admin123') {
        const user = { email, role: 'admin', name: 'Administrator' };
        localStorage.setItem(LOCAL_STORAGE_KEYS.user, JSON.stringify(user));
        setCurrentUser(user);
        return { ok: true };
      }
      return { ok: false, message: 'Invalid admin credentials' };
    }

    const users = getStoredUsers();
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (found) {
      const user = { email: found.email, name: found.name, role: 'user' };
      localStorage.setItem(LOCAL_STORAGE_KEYS.user, JSON.stringify(user));
      setCurrentUser(user);
      return { ok: true };
    }
    return { ok: false, message: 'Invalid user credentials' };
  };

  const register = (name, email, password) => {
    const users = getStoredUsers();
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      return { ok: false, message: 'Email already registered' };
    }
    const newUser = { name, email, password };
    setStoredUsers([...users, newUser]);
    return { ok: true };
  };

  const logout = () => {
    // Clear all application data on logout
    localStorage.clear();
    setCurrentUser(null);
  };

  const value = useMemo(() => ({ currentUser, login, logout, register }), [currentUser]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}


