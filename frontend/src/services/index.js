const DEFAULT_API_URL = 'https://task-manager-backend-0z0r.onrender.com';
const API_URL = (process.env.REACT_APP_API_URL || DEFAULT_API_URL).replace(/\/+$/, '');

export async function fetchTasksService() {
  const res = await fetch(`${API_URL}/tasks`);
  if (!res.ok) throw new Error('Could not fetch tasks');
  return res.json();
}

export async function createTaskService(formData) {
  const res = await fetch(`${API_URL}/tasks`, {
    method: 'POST',
    body: formData,
  });
  if (!res.ok) throw new Error('Could not create task');
  return res.json();
}

export async function updateTaskService(taskId, data, isFormData = false) {
  const options = { method: 'PATCH' };

  if (isFormData) {
    options.body = data;
  } else {
    options.headers = { 'Content-Type': 'application/json' };
    options.body = JSON.stringify(data);
  }

  const res = await fetch(`${API_URL}/tasks/${taskId}`, options);
  if (!res.ok) throw new Error('Could not update task');
  return res.json();
}

export async function deleteTaskService(taskId) {
  const res = await fetch(`${API_URL}/tasks/${taskId}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Could not delete task');
  return res.json();
}

export function getTaskFileUrlService(taskId, download = false) {
  if (download) {
    return `${API_URL}/tasks/${taskId}/file?download=true`;
  }
  return `${API_URL}/tasks/${taskId}/file`;
}