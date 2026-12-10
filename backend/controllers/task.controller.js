const TaskService = require('../services/task.service');
const TaskServiceInstance = new TaskService();

const getTasks = async (req, res) => {
  try {
    const tasks = await TaskServiceInstance.find();
    const formattedTasks = tasks.map((task) => {
      const obj = task.toObject();
      const hasFile = Boolean(obj.linkedFile && obj.linkedFile.data);
      delete obj.linkedFile;
      return {
        ...obj,
        hasFile,
      };
    });
    res.status(200).json(formattedTasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getTaskFile = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await TaskServiceInstance.findById(id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    if (!task.linkedFile || !task.linkedFile.data) {
      return res.status(404).json({ message: 'No file attached to this task' });
    }

    res.set('Content-Type', task.linkedFile.contentType || 'application/pdf');
    if (req.query.download === 'true') {
      const fileName = task.linkedFile.originalName || `${task.title || 'task'}.pdf`;
      res.set('Content-Disposition', `attachment; filename="${fileName}"`);
    } else {
      res.set('Content-Disposition', 'inline');
    }

    return res.status(200).send(task.linkedFile.data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const createTask = async (req, res) => {
  try {
    const { title, description, deadline, status } = req.body;
    const payload = {
      title,
      description,
      deadline,
    };

    if (status) {
      payload.status = status;
    }

    if (req.file) {
      payload.linkedFile = {
        data: req.file.buffer,
        contentType: req.file.mimetype,
        originalName: req.file.originalname,
      };
    }

    const newTask = await TaskServiceInstance.create(payload);
    const createdObj = newTask.toObject();
    const hasFile = Boolean(createdObj.linkedFile && createdObj.linkedFile.data);
    delete createdObj.linkedFile;

    res.status(201).json({ ...createdObj, hasFile });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const payload = { ...req.body };

    if (req.file) {
      payload.linkedFile = {
        data: req.file.buffer,
        contentType: req.file.mimetype,
        originalName: req.file.originalname,
      };
    }

    const updated = await TaskServiceInstance.update(id, payload);
    if (!updated) {
      return res.status(404).json({ message: 'Task not found' });
    }

    const updatedObj = updated.toObject();
    const hasFile = Boolean(updatedObj.linkedFile && updatedObj.linkedFile.data);
    delete updatedObj.linkedFile;

    res.status(200).json({ ...updatedObj, hasFile });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await TaskServiceInstance.delete(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = {
  getTasks,
  getTaskFile,
  createTask,
  updateTask,
  deleteTask,
};