import React from 'react';
import { AppBar as MuiAppBar, Toolbar, Typography } from '@mui/material';

function AppBar() {
  return (
    <MuiAppBar position="static" sx={{ bgcolor: '#1976d2' }}>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ fontWeight: 500 }}>
          Task Manager
        </Typography>
      </Toolbar>
    </MuiAppBar>
  );
}

export default AppBar;