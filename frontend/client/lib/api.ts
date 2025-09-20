import axios from "axios";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://127.0.0.1:8000";
const api = axios.create({ baseURL: `${API_BASE}/api/` });

const getAccess  = () => (typeof window !== "undefined" ? localStorage.getItem("access")  : null);
const getRefresh = () => (typeof window !== "undefined" ? localStorage.getItem("refresh") : null);
export const setTokens = (access: string, refresh: string) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("access", access);
    localStorage.setItem("refresh", refresh);
  }
};
export const clearTokens = () => {
  if (typeof window !== "undefined") {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("user");
  }
};

api.interceptors.request.use(cfg => {
  const t = getAccess();
  if (t) cfg.headers.Authorization = `Bearer ${t}`;
  return cfg;
});

let isRefreshing = false;
let queue: Array<(t: string) => void> = [];
const flush = (t: string) => { queue.forEach(fn => fn(t)); queue = []; };

api.interceptors.response.use(
  r => r,
  async err => {
    const original = err.config as any;
    if (err.response?.status === 401 && !original._retry) {
      original._retry = true;
      const refresh = getRefresh();
      if (!refresh) { clearTokens(); return Promise.reject(err); }
      if (!isRefreshing) {
        isRefreshing = true;
        try {
          const { data } = await axios.post(`${API_BASE}/api/auth/refresh/`, { refresh });
          localStorage.setItem("access", data.access);
          isRefreshing = false; flush(data.access);
        } catch (e) {
          isRefreshing = false; clearTokens();
          return Promise.reject(e);
        }
      }
      return new Promise(resolve => {
        queue.push((token: string) => {
          original.headers.Authorization = `Bearer ${token}`;
          resolve(api(original));
        });
      });
    }
    return Promise.reject(err);
  }
);

export default api;
