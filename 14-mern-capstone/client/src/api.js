// All server communication in one place.
// Vite proxies /api to the Express server (see vite.config.js).

async function request(method, path, body) {
  const res = await fetch(path, {
    method,
    headers: body === undefined ? {} : { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || `Request failed: ${res.status}`);
  }
  return res.status === 204 ? null : res.json();
}

export const listTasks = () => request('GET', '/api/tasks');
export const createTask = (title) => request('POST', '/api/tasks', { title });
export const setTaskDone = (id, done) => request('PATCH', `/api/tasks/${id}`, { done });
export const deleteTask = (id) => request('DELETE', `/api/tasks/${id}`);
