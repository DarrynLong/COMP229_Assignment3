// AuthContext.jsx - signed-in user state, login/signup/logout, and a helper for API calls
// Author: Darryn
// Centennial College - Fall 2026

//=============================================================
//                          IMPORTS
//=============================================================

// import the React hooks used by the auth context
import { createContext, useContext, useEffect, useState } from "react";


//=============================================================
//                         API HELPER
//=============================================================

// send a request to the backend with the saved login token
// and throw an Error with the server's message when the request fails
export async function apiRequest(path, method = "GET", body) {
  const token = localStorage.getItem("token");
  const response = await fetch(path, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  });

  const data = await response.json().catch(() => null);
  if (!response.ok) throw new Error(data?.error || "Something went wrong");
  return data;
}


//=============================================================
//                        AUTH CONTEXT
//=============================================================

// create the context that holds the signed-in user
const AuthContext = createContext(null);

// provide the signed-in user and the login, signup, and logout functions to the app
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(localStorage.getItem("token")));

  // restore the signed-in user after a page refresh when the saved token is still valid
  useEffect(() => {
    if (!localStorage.getItem("token")) return;
    apiRequest("/api/auth/me")
      .then(setUser)
      .catch(() => localStorage.removeItem("token"))
      .finally(() => setLoading(false));
  }, []);

  // sign in, then save the token and the user
  const login = async (email, password) => {
    const data = await apiRequest("/api/auth/signin", "POST", { email, password });
    localStorage.setItem("token", data.token);
    setUser(data.user);
  };

  // create a new account, then sign in to it
  const signup = async (name, email, password) => {
    await apiRequest("/api/auth/signup", "POST", { name, email, password });
    await login(email, password);
  };

  // sign out, then remove the saved token and the user
  const logout = () => {
    apiRequest("/api/auth/signout").catch(() => {});
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, isAdmin: user?.role === "admin", login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// read the auth context from any component
export function useAuth() {
  return useContext(AuthContext);
}
