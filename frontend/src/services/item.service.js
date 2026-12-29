const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/$/, '');

const handleResponse = async (response) => {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed with status ${response.status}`);
  }
  return data;
};

export const getItems = async ({ search = '', reportType = 'All', category = 'All', status = 'All' } = {}) => {
  const params = new URLSearchParams();
  if (search.trim()) params.set('search', search.trim());
  if (reportType && reportType !== 'All') params.set('reportType', reportType);
  if (category && category !== 'All') params.set('category', category);
  if (status && status !== 'All') params.set('status', status);

  const query = params.toString();
  const url = `${API_BASE_URL}/items${query ? `?${query}` : ''}`;
  const response = await fetch(url);
  return handleResponse(response);
};

export const getItemById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/items/${id}`);
  return handleResponse(response);
};

export const createItem = async (itemData) => {
  const response = await fetch(`${API_BASE_URL}/items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(itemData),
  });
  return handleResponse(response);
};

export const updateItem = async (id, updateData) => {
  const response = await fetch(`${API_BASE_URL}/items/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updateData),
  });
  return handleResponse(response);
};

export const deleteItem = async (id) => {
  const response = await fetch(`${API_BASE_URL}/items/${id}`, {
    method: 'DELETE',
  });
  return handleResponse(response);
};
