const router = require('express').Router();
const multer = require('multer');
const {
  getTasks,
  getTaskFile,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/task.controller');

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB limit
});

router.get('/', getTasks);
router.get('/:id/file', getTaskFile);
router.post('/', upload.single('linkedFile'), createTask);
router.patch('/:id', upload.single('linkedFile'), updateTask);
router.delete('/:id', deleteTask);

module.exports = router;