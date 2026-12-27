import { createContext, useContext, useState } from "react";
export const AuthContext = createContext();
export default function AuthContextProvider({ children }) {
  const tkLocal = localStorage.getItem("token");
  const usLocal = JSON.parse(localStorage.getItem("user"));
  const [token, setToken] = useState(tkLocal);
  const [user, setUser] = useState(usLocal);
  const handleAuth = (tk, us) => {
    if (tk) {
      localStorage.setItem("token", tk);
      localStorage.setItem("user", JSON.stringify(us));
    } else {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
    setToken(tk);
    setUser(us);
  };
  return (
    <AuthContext.Provider value={{ token, user, handleAuth }}>
      {children}
    </AuthContext.Provider>
  );
}
export const getAuth = () => useContext(AuthContext);
