import React, { useEffect, useState } from 'react';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  TextField,
} from '@mui/material';
import { formatDateInput } from '../utils';
import FileUpload from './FileUpload';

function TaskModal({ open, onClose, onSubmit, initialTask, submitting }) {
  const isEdit = Boolean(initialTask);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState('');
  const [file, setFile] = useState(null);
  const [fileError, setFileError] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialTask) {
      setTitle(initialTask.title || '');
      setDescription(initialTask.description || '');
      setDeadline(formatDateInput(initialTask.deadline));
    } else {
      setTitle('');
      setDescription('');
      setDeadline('');
    }
    setFile(null);
    setFileError('');
    setErrors({});
  }, [initialTask, open]);

  function handleFileChange(e) {
    const selectedFile = e.target.files[0];
    if (!selectedFile) return;

    if (selectedFile.type !== 'application/pdf') {
      setFileError('Only PDF files are allowed');
      return;
    }

    setFileError('');
    setFile(selectedFile);
  }

  function handleSave(e) {
    e.preventDefault();

    const formErrors = {};
    if (!title.trim()) formErrors.title = 'Title is required';
    if (!description.trim()) formErrors.description = 'Description is required';
    if (!deadline) formErrors.deadline = 'Deadline is required';

    setErrors(formErrors);
    if (Object.keys(formErrors).length > 0) return;

    const formData = new FormData();
    formData.append('title', title.trim());
    formData.append('description', description.trim());
    formData.append('deadline', deadline);
    if (file) {
      formData.append('linkedFile', file);
    }

    onSubmit(formData, initialTask ? initialTask._id : null);
  }

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <form onSubmit={handleSave} noValidate>
        <DialogTitle>{isEdit ? 'Edit Task' : 'Add Task'}</DialogTitle>
        <DialogContent>
          <Stack spacing={2.5} sx={{ mt: 1.5 }}>
            <TextField
              label="Title"
              required
              fullWidth
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              error={Boolean(errors.title)}
              helperText={errors.title}
            />

            <TextField
              label="Description"
              required
              fullWidth
              multiline
              minRows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              error={Boolean(errors.description)}
              helperText={errors.description}
            />

            <TextField
              label="Deadline"
              type="date"
              required
              fullWidth
              InputLabelProps={{ shrink: true }}
              sx={{
                '& .MuiInputLabel-root': {
                  backgroundColor: '#ffffff',
                  px: 0.75,
                },
                '& .MuiInputBase-input': {
                  pt: 1.5,
                },
              }}
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              error={Boolean(errors.deadline)}
              helperText={errors.deadline}
            />

            <FileUpload
              file={file}
              hasExistingFile={Boolean(initialTask && initialTask.hasFile)}
              isEdit={isEdit}
              error={fileError}
              onFileChange={handleFileChange}
            />
          </Stack>
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={onClose} disabled={submitting}>
            CANCEL
          </Button>
          <Button type="submit" variant="contained" disabled={submitting}>
            {isEdit ? 'UPDATE' : 'SAVE'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

export default TaskModal;