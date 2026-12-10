export const formatDateDisplay = (dateValue) => {
  if (!dateValue) return '';
  const d = new Date(dateValue);
  if (Number.isNaN(d.getTime())) return '';
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
};

export const formatDateInput = (dateValue) => {
  if (!dateValue) return '';
  const d = new Date(dateValue);
  if (Number.isNaN(d.getTime())) return '';
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${year}-${month}-${day}`;
};

export const getDisplayStatus = (task) => {
  const now = new Date();
  const endOfDayNow = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999);
  const deadlineDate = new Date(task.deadline);

  // Compare against deadline end-of-day if deadline has no specific time
  const deadline = new Date(deadlineDate);
  if (
    deadline.getHours() === 0 &&
    deadline.getMinutes() === 0 &&
    deadline.getSeconds() === 0
  ) {
    deadline.setHours(23, 59, 59, 999);
  }

  if (endOfDayNow <= deadline) {
    return 'In Progress';
  }

  if (task.status === 'DONE') {
    return 'Achieved';
  }

  return 'Failed';
};