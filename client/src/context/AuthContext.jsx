import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";
import { authService } from "../services/authService";
import { TOKEN_KEY } from "../services/api";

const AuthContext = createContext(null);
const USER_KEY = "cleanbengaluru_user";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem(USER_KEY);
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [checkingAuth, setCheckingAuth] = useState(true);

  const setSession = useCallback((session) => {
    localStorage.setItem(TOKEN_KEY, session.token);
    localStorage.setItem(USER_KEY, JSON.stringify(session.user));
    setUser(session.user);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setUser(null);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);

    if (!token) {
      setCheckingAuth(false);
      return;
    }

    authService
      .me()
      .then((currentUser) => {
        localStorage.setItem(USER_KEY, JSON.stringify(currentUser));
        setUser(currentUser);
      })
      .catch(logout)
      .finally(() => setCheckingAuth(false));
  }, [logout]);

  const value = useMemo(
    () => ({
      user,
      checkingAuth,
      isAuthenticated: Boolean(user),
      isAdmin: user?.role === "ADMIN",
      async login(payload) {
        const session = await authService.login(payload);
        setSession(session);
        return session;
      },
      async register(payload) {
        const session = await authService.register(payload);
        setSession(session);
        return session;
      },
      logout
    }),
    [checkingAuth, logout, setSession, user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
