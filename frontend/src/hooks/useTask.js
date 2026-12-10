import { useEffect, useState } from 'react';
import { fetchTasksService } from '../services';

export function useTask() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  async function refreshTasks() {
    setLoading(true);
    try {
      const data = await fetchTasksService();
      setTasks(data);
    } catch (error) {
      console.log('Error loading tasks:', error);
    }
    setLoading(false);
  }

  useEffect(() => {
    refreshTasks();
  }, []);

  return { tasks, setTasks, loading, refreshTasks };
}