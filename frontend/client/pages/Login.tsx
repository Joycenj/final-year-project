import { useRouter } from "next/router";
import api from "../lib/api"; // your axios instance
import { useState } from "react";

export default function Login() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");

    try {
      // Call your backend
      const res = await api.post("auth/login/", { username, password });

      // Accept either DRF token or JWT response shapes
      const token =
        res.data?.token ||               // DRF authtoken
        res.data?.access ||              // JWT access token
        res.data?.key;                   // sometimes libraries return 'key'

      if (!token) {
        setErr("Login succeeded but no token was returned.");
        return;
      }

      // Save token for guards and set default header for future calls
      localStorage.setItem("token", token);
      api.defaults.headers.common.Authorization = `Bearer ${token}`;

      // Redirect (replace prevents going back to /login on Back button)
      await router.replace("/dashboard");

      // Fallback in case router is stuck by some stale cache
      setTimeout(() => {
        if (window.location.pathname !== "/dashboard") {
          window.location.href = "/dashboard";
        }
      }, 200);

    } catch (e: any) {
      // Show backend error message if available
      const msg =
        e?.response?.data?.detail ||
        e?.response?.data?.message ||
        e?.response?.data?.non_field_errors?.[0] ||
        "Login failed. Check your credentials.";
      setErr(msg);
    }
  }

  return (
    <form onSubmit={submit} className="max-w-sm mx-auto p-6 space-y-4">
      {err ? <p className="text-red-600 text-sm">{err}</p> : null}
      <input
        className="border p-2 w-full"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <input
        className="border p-2 w-full"
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button className="bg-blue-600 text-white px-4 py-2 rounded" type="submit">
        Login
      </button>
    </form>
  );
}
