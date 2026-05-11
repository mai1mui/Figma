const BASE = import.meta.env.VITE_API_URL?.replace(/\/+$/, "") || "http://127.0.0.1:8000";

async function request(path, opt = {}) {
  const res = await fetch(`${BASE}${path}`, {
    method: "GET",
    headers: { "Content-Type": "application/json", ...(opt.headers || {}) },
    body: opt.body ? JSON.stringify(opt.body) : undefined,
    ...opt,
  });
  let data = null;
  try { data = await res.json(); } catch {}
  if (!res.ok) {
    const msg = data?.message || `HTTP ${res.status}`;
    throw new Error(msg);
  }
  return data;
}

export default {
  get: (path) => request(path),
  post: (path, body) => request(path, { method: "POST", body }),
};
