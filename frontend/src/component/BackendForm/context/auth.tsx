import React, { createContext, useState } from "react";

export const AuthContext = createContext(null);

export const AuthProvidor = ({ children }) => {
  const userinfo = localStorage.getItem("userInfo");

  const [user, setUser] = useState(userinfo ? JSON.parse(userinfo) : null);

  const login = (user) => {
    localStorage.setItem("userInfo", JSON.stringify(user));
    setUser(user);
  };

  const logout = () => {
    localStorage.removeItem("userInfo");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
