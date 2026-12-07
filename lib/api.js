import { useEffect, useState, useCallback } from "react";
import toast from "react-hot-toast";

let token = null;

// JWT is requested from the server using the BetterAuth session cookie
async function getToken() {
  if (token) return token;
  const r = await fetch("/api/jwt", { method: "POST", credentials: "include" });
  if (!r.ok) return null;
  token = (await r.json()).token;
  return token;
}
export const clearToken = () => { token = null; };

export async function api(path, { method = "GET", body, auth = true } = {}, retried = false) {
  const t = auth ? await getToken() : null;
  const r = await fetch(`/api${path}`, {
    method,
    headers: { "Content-Type": "application/json", ...(t && { Authorization: `Bearer ${t}` }) },
    body: body && JSON.stringify(body),
  });
  // expired or stale token: get a fresh one once and try again
  if (r.status === 401 && auth && !retried) { clearToken(); return api(path, { method, body, auth }, true); }
  const data = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(data.message || "Something went wrong");
  return data;
}

export function useFetch(path, auth = true) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const load = useCallback(() => {
    if (!path) return;
    setLoading(true);
    api(path, { auth }).then(setData).catch((e) => toast.error(e.message)).finally(() => setLoading(false));
  }, [path, auth]);
  useEffect(load, [load]);
  return { data, loading, reload: load };
}
