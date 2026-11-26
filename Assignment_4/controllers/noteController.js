const Note = require('../models/Note');
const eventEmitter = require('../events/eventEmitter');

const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: "Title and content are required" });
    }

    const note = await Note.create({
      title,
      content,
      owner: req.user.id
    });

    eventEmitter.emit('noteCreated', note);

    return res.status(201).json(note);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getNotes = async (req, res) => {
  try {
    const query = req.user.role === 'admin' ? {} : { owner: req.user.id };
    const notes = await Note.find(query).sort({ createdAt: 1 });
    return res.status(200).json(notes);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getNoteById = async (req, res) => {
  return res.status(200).json(req.note);
};

const updateNote = async (req, res) => {
  try {
    const { title, content } = req.body;
    const note = req.note;

    if (title !== undefined) note.title = title;
    if (content !== undefined) note.content = content;

    const updatedNote = await note.save();
    return res.status(200).json(updatedNote);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const deleteNote = async (req, res) => {
  try {
    const note = req.note;
    await note.deleteOne();

    eventEmitter.emit('noteDeleted', note);

    return res.status(200).json({ message: "Note deleted successfully" });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createNote,
  getNotes,
  getNoteById,
  updateNote,
  deleteNote
};
