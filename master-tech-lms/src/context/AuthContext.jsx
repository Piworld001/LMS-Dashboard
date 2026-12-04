import { createContext, useState } from "react";
import { loginRequest } from "../services/api";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => localStorage.getItem("lms_token") !== null
  );

  // REAL login: asks Django, and saves the tokens only if it says yes
  async function login(username, password) {
    try {
      const tokens = await loginRequest(username, password);
      localStorage.setItem("lms_token", tokens.access);
      localStorage.setItem("lms_refresh", tokens.refresh);
      setIsAuthenticated(true);
      return { success: true };
    } catch (error) {
      // Django answers 401 for a wrong username or password
      if (error.response?.status === 401) {
        return { success: false, message: "Invalid username or password." };
      }
      return { success: false, message: "Cannot reach the server. Is Django running?" };
    }
  }

  function logout() {
    localStorage.removeItem("lms_token");
    localStorage.removeItem("lms_refresh");
    setIsAuthenticated(false);
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}