// Central API client for MotoBharat backend.
// An empty URL uses Vite's /api proxy during local development.
const BASE_URL = (import.meta.env?.VITE_API_URL || '').replace(/\/$/, '');
function getToken() {
    return localStorage.getItem('motobharat_token');
}
async function request(path, options = {}) {
    const token = getToken();
    const headers = {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {})
    };
    const response = await fetch(`${BASE_URL}${path}`, { ...options, headers });
    if (!response.ok) {
        const errBody = await response.json().catch(() => ({ error: response.statusText }));
        throw new Error(errBody.error || `Request failed: ${response.status}`);
    }
    return response.json();
}
export const api = {
    get: (path) => request(path),
    post: (path, body) => request(path, { method: 'POST', body: JSON.stringify(body) }),
    delete: (path) => request(path, { method: 'DELETE' })
};
