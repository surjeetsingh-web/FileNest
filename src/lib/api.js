const API_URL = process.env.REACT_APP_API_URL || "http://localhost:3001/api";
export const getToken = () => localStorage.getItem("filenest_token");
export const api = async (path, options = {}) => {
  const headers = new Headers(options.headers || {});
  const token = getToken();
  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (!(options.body instanceof FormData) && options.body !== undefined)
    headers.set("Content-Type", "application/json");
  const res = await fetch(`${API_URL}${path}`, { ...options, headers });
  const contentType = res.headers.get("content-type") || "";
  const data = contentType.includes("application/json")
    ? await res.json()
    : await res.blob();
  if (!res.ok) throw new Error(data?.message || "Request failed");
  return data;
};
export const apiUrl = API_URL;
