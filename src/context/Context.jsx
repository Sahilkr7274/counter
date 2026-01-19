import { createContext, useState, useContext } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [userRole, setUserRole] = useState("user");
  const [token, setToken] = useState("");

  const login = (name, role = "user", authToken = "mock-token") => {
    setIsLoggedIn(true);
    setUserName(name);
    setUserRole(role);
    setToken(authToken);
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUserName("");
    setUserRole("user");
    setToken("");
  };

  return (
    <AuthContext.Provider value={{ 
      isLoggedIn, 
      userName, 
      userRole, 
      token, 
      login, 
      logout 
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

export default AuthContext;
