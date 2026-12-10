import React, { useState } from 'react';
import {
  Alert,
  Box,
  Container,
  Fab,
  Paper,
  Snackbar,
  Tooltip,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { useTask } from '../hooks/useTask';
import { useTaskManager } from '../hooks/useTaskManager';
import LoadingIndicator from './LoadingIndicator';
import TaskModal from './TaskModal';
import TaskTable from './TaskTable';

function TaskManager() {
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success',
  });

  function showMessage(message, severity = 'success') {
    setSnackbar({
      open: true,
      message: message,
      severity: severity,
    });
  }

  const { tasks, setTasks, loading } = useTask();
  const manager = useTaskManager(tasks, setTasks, showMessage);

  return (
    <Box sx={{ pb: 10 }}>
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        {loading ? (
          <LoadingIndicator />
        ) : tasks.length === 0 ? (
          <Paper sx={{ p: 5, textAlign: 'center' }}>
            <Typography variant="h6" color="text.secondary">
              No tasks found!
            </Typography>
          </Paper>
        ) : (
          <TaskTable
            tasks={tasks}
            onMarkAsDone={manager.handleMarkAsDone}
            onEdit={manager.handleOpenEdit}
            onDelete={manager.handleDelete}
          />
        )}
      </Container>

      <Tooltip title="Add Task">
        <Fab
          color="primary"
          aria-label="add task"
          onClick={manager.handleOpenAdd}
          sx={{ position: 'fixed', bottom: 24, right: 24 }}
        >
          <AddIcon />
        </Fab>
      </Tooltip>

      <TaskModal
        open={manager.modalOpen}
        onClose={manager.handleCloseModal}
        onSubmit={manager.handleSaveTask}
        initialTask={manager.editingTask}
        submitting={manager.submitting}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert
          severity={snackbar.severity}
          variant="filled"
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default TaskManager;