export function formatDateDisplay(deadline) {
  if (!deadline) return '-';

  const date = new Date(deadline);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();

  return `${day}/${month}/${year}`;
}

export function formatDateInput(deadline) {
  if (!deadline) return '';

  const date = new Date(deadline);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

export function getDisplayStatus(task) {
  if (!task || !task.deadline) return 'In Progress';

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dueDate = new Date(task.deadline);
  dueDate.setHours(0, 0, 0, 0);

  const isPastDeadline = dueDate < today;
  const isDone = task.status === 'DONE';

  if (isPastDeadline && isDone) {
    return 'Achieved';
  }
  if (isPastDeadline && !isDone) {
    return 'Failed';
  }
  return 'In Progress';
}