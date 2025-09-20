// frontend/client/auth.ts
import { useEffect, useState } from "react";

export type Role =
  | "client"
  | "pharmacy_staff"
  | "hospital_staff"
  | "clinic_staff"
  | "delivery"
  | "admin";

export interface User {
  id?: number;
  username: string;
  email?: string;
  role: Role;
}

const API =
  process.env.NEXT_PUBLIC_API_BASE ?? "http://127.0.0.1:8000";

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("access_token");
}
export function setToken(token: string) {
  if (typeof window !== "undefined") {
    localStorage.setItem("access_token", token);
  }
}
export function clearToken() {
  if (typeof window !== "undefined") {
    localStorage.removeItem("access_token");
  }
}
export function authHeaders(): Record<string, string> {
  const t = getToken();
  return t ? { Authorization: `Bearer ${t}` } : {};
}

/** Simple auth hook: fetches /api/auth/me using the stored access token */
export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const token = getToken();

    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    (async () => {
      try {
        const res = await fetch(`${API}/api/auth/me/`, {
          headers: {
            "Content-Type": "application/json",
            ...authHeaders(),
          },
        });
        if (!active) return;

        if (res.ok) {
          const data = (await res.json()) as User;
          setUser(data);
        } else {
          setUser(null);
        }
      } catch {
        setUser(null);
      } finally {
        if (active) setLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, []);

  const logout = () => {
    clearToken();
    setUser(null);
  };

  return { user, loading, setUser, logout };
}
