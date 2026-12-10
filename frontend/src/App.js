import React from 'react';
import { Box } from '@mui/material';
import AppBar from './components/AppBar';
import TaskManager from './components/TaskManager';

function App() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f7fa' }}>
      <AppBar />
      <TaskManager />
    </Box>
  );
}

export default App;