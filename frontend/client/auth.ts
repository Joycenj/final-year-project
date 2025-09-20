import { useEffect, useState } from "react";
import api from "./lib/api";

export type Role = "client"|"pharmacy_staff"|"hospital_staff"|"clinic_staff"|"delivery"|"admin";
export interface User { id?: number; username: string; email?: string; role: Role; }

export function useAuth() {
  const [user, setUser] = useState<User|null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const { data } = await api.get<User>("auth/me/");
        if (alive) setUser(data);
      } catch {
        if (alive) setUser(null);
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => { alive = false; };
  }, []);

  const logout = async () => {
    try {
      const refresh = typeof window !== "undefined" ? localStorage.getItem("refresh") : null;
      if (refresh) await api.post("auth/logout/", { refresh });
    } catch {}
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("user");
    setUser(null);
  };

  return { user, loading, setUser, logout };
}
