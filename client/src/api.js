const BASE_URL = '/api/tasks';

async function request(url, options) {
  const res = await fetch(url, options);
  if (!res.ok) {
    const data = await res.json().catch(() => null);
    throw new Error(data?.error || 'Request failed');
  }
  return res.json();
}

export async function fetchTasks({ search, status }) {
  const params = new URLSearchParams();
  if (search) params.set('search', search);
  if (status && status !== 'all') params.set('status', status);

  const query = params.toString();
  return request(`${BASE_URL}${query ? `?${query}` : ''}`);
}

export async function createTask(task) {
  return request(BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(task),
  });
}

export async function updateTask(id, updates) {
  return request(`${BASE_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates),
  });
}

export async function deleteTask(id) {
  return request(`${BASE_URL}/${id}`, { method: 'DELETE' });
}