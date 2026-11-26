const express = require('express');
const { verifyToken } = require('../middleware/authMiddleware');
const { authorizeNoteAccess } = require('../middleware/rbacMiddleware');
const {
  createNote,
  getNotes,
  getNoteById,
  updateNote,
  deleteNote
} = require('../controllers/noteController');

const router = express.Router();

router.use(verifyToken);

router.post('/', createNote);
router.get('/', getNotes);
router.get('/:id', authorizeNoteAccess, getNoteById);
router.put('/:id', authorizeNoteAccess, updateNote);
router.delete('/:id', authorizeNoteAccess, deleteNote);

module.exports = router;
