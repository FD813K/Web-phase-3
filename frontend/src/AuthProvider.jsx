import { useCallback, useEffect, useMemo, useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { AuthContext } from "./authContext.js";
import useAuth from "./useAuth.js";
import { loginUserAxiosFunction, setAuthToken } from "./Service/api.js";

const authUserStorageKey = "authUser";

function getStoredAuth() {
  const token = window.localStorage.getItem("authToken");
  const storedUser = window.localStorage.getItem(authUserStorageKey);

  if (!token || !storedUser) {
    window.localStorage.removeItem("authToken");
    window.localStorage.removeItem(authUserStorageKey);
    return { token: null, user: null };
  }

  try {
    const user = JSON.parse(storedUser);
    if (!user || typeof user !== "object" || !user.id || !user.role) {
      throw new Error("Stored user data is invalid");
    }
    return { token, user };
  } catch {
    window.localStorage.removeItem("authToken");
    window.localStorage.removeItem(authUserStorageKey);
    return { token: null, user: null };
  }
}

export function AuthProvider() {
  const navigate = useNavigate();
  const [auth, setAuth] = useState(getStoredAuth);

  useEffect(() => {
    function handleUnauthorized() {
      setAuthToken(null);
      window.localStorage.removeItem(authUserStorageKey);
      setAuth({ token: null, user: null });
      navigate("/login", { replace: true });
    }

    window.addEventListener("auth:unauthorized", handleUnauthorized);
    return () => window.removeEventListener("auth:unauthorized", handleUnauthorized);
  }, [navigate]);

  const login = useCallback(async (credentials) => {
    const result = await loginUserAxiosFunction(credentials);
    setAuthToken(result.token);
    window.localStorage.setItem(authUserStorageKey, JSON.stringify(result.user));
    setAuth({ token: result.token, user: result.user });
    return result;
  }, []);

  const logout = useCallback(() => {
    setAuthToken(null);
    window.localStorage.removeItem(authUserStorageKey);
    setAuth({ token: null, user: null });
    navigate("/login", { replace: true });
  }, [navigate]);

  const updateUser = useCallback((user) => {
    window.localStorage.setItem(authUserStorageKey, JSON.stringify(user));
    setAuth((current) => ({ ...current, user }));
  }, []);

  const value = useMemo(() => ({
    ...auth,
    login,
    logout,
    updateUser,
  }), [auth, login, logout, updateUser]);

  return (
    <AuthContext.Provider value={value}>
      <Outlet />
    </AuthContext.Provider>
  );
}

export function LogoutButton({ className = "back-btn" }) {
  const { logout } = useAuth();
  return <button type="button" className={className} onClick={logout}>Logout</button>;
}
