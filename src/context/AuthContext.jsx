import { createContext, useContext, useEffect, useState } from "react";
import { api, getToken } from "../lib/api";
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!getToken()) {
      setLoading(false);
      return;
    }
    api("/auth/me")
      .then((r) => setUser(r.user))
      .catch(() => localStorage.removeItem("filenest_token"))
      .finally(() => setLoading(false));
  }, []);
  const login = async (email, password) => {
    const r = await api("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    localStorage.setItem("filenest_token", r.token);
    setUser(r.user);
    return r.user;
  };
  const register = async (name, email, password) => {
    const r = await api("/auth/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    });
    localStorage.setItem("filenest_token", r.token);
    setUser(r.user);
    return r.user;
  };
  const logout = () => {
    localStorage.removeItem("filenest_token");
    setUser(null);
  };
  return (
    <AuthContext.Provider
      value={{ user, setUser, loading, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
export const useAuth = () => useContext(AuthContext);
