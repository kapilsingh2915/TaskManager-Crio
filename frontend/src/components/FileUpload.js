import React from 'react';
import { Box, Button, Typography } from '@mui/material';
import UploadFileIcon from '@mui/icons-material/UploadFile';

function FileUpload({ file, hasExistingFile, isEdit, error, onFileChange }) {
  return (
    <Box>
      <Button
        component="label"
        variant="contained"
        startIcon={<UploadFileIcon />}
        size="small"
      >
        UPLOAD PDF
        <input
          type="file"
          accept="application/pdf"
          hidden
          onChange={onFileChange}
        />
      </Button>

      {file && (
        <Typography variant="caption" display="block" sx={{ mt: 0.75 }}>
          Selected: {file.name}
        </Typography>
      )}

      {!file && isEdit && hasExistingFile && (
        <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 0.75 }}>
          PDF already attached (upload a new PDF to replace)
        </Typography>
      )}

      {error && (
        <Typography variant="caption" color="error" display="block" sx={{ mt: 0.75 }}>
          {error}
        </Typography>
      )}
    </Box>
  );
}

export default FileUpload;