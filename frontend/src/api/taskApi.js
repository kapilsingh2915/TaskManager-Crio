const BASE_URL = 'http://localhost:8082/tasks';

export const fetchTasks = async () => {
  const res = await fetch(BASE_URL);
  if (!res.ok) {
    throw new Error('Failed to fetch tasks');
  }
  return res.json();
};

export const createTaskApi = async (formData) => {
  const res = await fetch(BASE_URL, {
    method: 'POST',
    body: formData,
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Failed to create task');
  }
  return data;
};

export const updateTaskApi = async (id, payload, isFormData = false) => {
  const options = {
    method: 'PATCH',
  };

  if (isFormData) {
    options.body = payload;
  } else {
    options.headers = { 'Content-Type': 'application/json' };
    options.body = JSON.stringify(payload);
  }

  const res = await fetch(`${BASE_URL}/${id}`, options);
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Failed to update task');
  }
  return data;
};

export const deleteTaskApi = async (id) => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok && res.status !== 204) {
    throw new Error('Failed to delete task');
  }
};

export const getTaskFileUrl = (id, download = false) => {
  return `${BASE_URL}/${id}/file${download ? '?download=true' : ''}`;
};