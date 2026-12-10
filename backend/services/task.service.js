const Task = require('../models/task.model');

class TaskService {
  async find() {
    return await Task.find({}).sort({ createdAt: -1 });
  }

  async findById(id) {
    return await Task.findById(id);
  }

  async create(body) {
    const task = new Task(body);
    return await task.save();
  }

  async update(id, body) {
    return await Task.findByIdAndUpdate(id, body, {
      new: true,
      runValidators: true,
    });
  }

  async delete(id) {
    return await Task.findByIdAndDelete(id);
  }
}

module.exports = TaskService;