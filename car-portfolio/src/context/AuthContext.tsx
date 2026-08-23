import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import {
  loginUser,
  registerUser,
  type User,
} from "../services/api";

interface AuthContextType {
  user: User | null;

  login: (
    email: string,
    password: string
  ) => Promise<boolean>;

  register: (
    name: string,
    email: string,
    password: string
  ) => Promise<boolean>;

  logout: () => Promise<void>;

  loading: boolean;

  isAuthenticated: boolean;
}

export const AuthContext =
  createContext<AuthContextType | null>(null);

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [loading, setLoading] =
    useState(false);

  const [user, setUser] =
    useState<User | null>(null);

  useEffect(() => {
    const saved =
      localStorage.getItem(
        "portfolio-user"
      );

    if (saved) {
      setUser(JSON.parse(saved));
    }
  }, []);

  async function login(
  email: string,
  password: string
) {
  setLoading(true);

  try {
    const loggedUser =
      await loginUser(email, password);

    setUser(loggedUser);

    localStorage.setItem(
      "portfolio-user",
      JSON.stringify(loggedUser)
    );

    await new Promise((resolve) =>
      setTimeout(resolve, 800)
    );

    return true;
  } catch (err) {
    console.error(err);
    return false;
  } finally {
    setLoading(false);
  }
}

  async function register(
  name: string,
  email: string,
  password: string
) {
  setLoading(true);

  try {
    const newUser =
      await registerUser({
        name,
        email,
        password,
      });

    setUser(newUser);

    localStorage.setItem(
      "portfolio-user",
      JSON.stringify(newUser)
    );

    await new Promise((resolve) =>
      setTimeout(resolve, 1000)
    );

    return true;
  } catch (err) {
    console.error(err);
    return false;
  } finally {
    setLoading(false);
  }
}

  async function logout() {

  setLoading(true);

  await new Promise((resolve) =>
    setTimeout(resolve, 1000)
  );

  setUser(null);

  localStorage.removeItem(
    "portfolio-user"
  );

  setLoading(false);

  window.location.reload();
}

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        loading,
        isAuthenticated:
          user !== null,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context =
    useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}