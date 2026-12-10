import { useState } from 'react';
import {
  createTaskService,
  deleteTaskService,
  updateTaskService,
} from '../services';

export function useTaskManager(tasks, setTasks, showMessage) {
  const [submitting, setSubmitting] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  function handleOpenAdd() {
    setEditingTask(null);
    setModalOpen(true);
  }

  function handleOpenEdit(task) {
    setEditingTask(task);
    setModalOpen(true);
  }

  function handleCloseModal() {
    setModalOpen(false);
    setEditingTask(null);
  }

  async function handleSaveTask(formData, taskId) {
    setSubmitting(true);
    try {
      if (taskId) {
        const updatedTask = await updateTaskService(taskId, formData, true);
        const updatedList = tasks.map((item) =>
          item._id === taskId ? updatedTask : item
        );
        setTasks(updatedList);
        showMessage('Task updated');
      } else {
        const createdTask = await createTaskService(formData);
        setTasks([createdTask, ...tasks]);
        showMessage('Task added');
      }
      handleCloseModal();
    } catch (error) {
      showMessage(error.message || 'Something went wrong', 'error');
    }
    setSubmitting(false);
  }

  async function handleMarkAsDone(task) {
    try {
      const updatedTask = await updateTaskService(task._id, { status: 'DONE' }, false);
      const updatedList = tasks.map((item) =>
        item._id === task._id ? updatedTask : item
      );
      setTasks(updatedList);
      showMessage('Task marked as DONE');
    } catch (error) {
      showMessage(error.message || 'Could not mark as done', 'error');
    }
  }

  async function handleDelete(taskId) {
    try {
      await deleteTaskService(taskId);
      const remainingTasks = tasks.filter((item) => item._id !== taskId);
      setTasks(remainingTasks);
      showMessage('Task deleted');
    } catch (error) {
      showMessage(error.message || 'Could not delete task', 'error');
    }
  }

  return {
    submitting,
    modalOpen,
    editingTask,
    handleOpenAdd,
    handleOpenEdit,
    handleCloseModal,
    handleSaveTask,
    handleMarkAsDone,
    handleDelete,
  };
}