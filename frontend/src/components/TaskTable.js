import React from 'react';
import {
  Chip,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import DeleteIcon from '@mui/icons-material/Delete';
import DownloadIcon from '@mui/icons-material/Download';
import EditIcon from '@mui/icons-material/Edit';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { getTaskFileUrlService } from '../services';
import { formatDateDisplay, getDisplayStatus } from '../utils';

function TaskTable({ tasks, onMarkAsDone, onEdit, onDelete }) {
  function getChipColor(task, displayStatus) {
    if (task.status === 'DONE' || displayStatus === 'Achieved') {
      return 'success';
    }
    if (displayStatus === 'Failed') {
      return 'error';
    }
    return 'warning';
  }

  return (
    <TableContainer component={Paper} elevation={1}>
      <Table>
        <TableHead>
          <TableRow sx={{ bgcolor: '#fafafa' }}>
            <TableCell sx={{ fontWeight: 600 }}>Title</TableCell>
            <TableCell sx={{ fontWeight: 600 }}>Description</TableCell>
            <TableCell sx={{ fontWeight: 600 }}>Deadline</TableCell>
            <TableCell sx={{ fontWeight: 600 }}>Status</TableCell>
            <TableCell sx={{ fontWeight: 600 }} align="center">
              Action
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {tasks.map((task) => {
            const displayStatus = getDisplayStatus(task);
            return (
              <TableRow key={task._id} hover>
                <TableCell>{task.title}</TableCell>
                <TableCell>{task.description}</TableCell>
                <TableCell>
                  <Typography variant="body2">
                    {formatDateDisplay(task.deadline)}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {displayStatus}
                  </Typography>
                </TableCell>
                <TableCell>
                  <Chip
                    label={task.status}
                    color={getChipColor(task, displayStatus)}
                    size="small"
                    sx={{ fontWeight: 600 }}
                  />
                </TableCell>
                <TableCell align="center">
                  <Stack direction="row" spacing={0.5} justifyContent="center">
                    {task.status !== 'DONE' && (
                      <Tooltip title="Mark as Done">
                        <IconButton
                          size="small"
                          color="success"
                          onClick={() => onMarkAsDone(task)}
                        >
                          <CheckCircleIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    )}

                    {task.hasFile && (
                      <>
                        <Tooltip title="View File">
                          <IconButton
                            size="small"
                            color="info"
                            component="a"
                            href={getTaskFileUrlService(task._id, false)}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <VisibilityIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Download PDF">
                          <IconButton
                            size="small"
                            color="primary"
                            component="a"
                            href={getTaskFileUrlService(task._id, true)}
                          >
                            <DownloadIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </>
                    )}

                    <Tooltip title="Edit">
                      <IconButton
                        size="small"
                        color="secondary"
                        onClick={() => onEdit(task)}
                      >
                        <EditIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>

                    <Tooltip title="Delete">
                      <IconButton
                        size="small"
                        color="error"
                        onClick={() => onDelete(task._id)}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </Stack>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default TaskTable;