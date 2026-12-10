import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';

function LoadingIndicator() {
  return (
    <Box sx={{ textAlign: 'center', py: 8 }}>
      <CircularProgress />
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
        Loading tasks...
      </Typography>
    </Box>
  );
}

export default LoadingIndicator;