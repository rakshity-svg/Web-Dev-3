const Note = require('../models/Note');

const authorizeNoteAccess = async (req, res, next) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    if (req.user.role !== 'admin' && note.owner.toString() !== req.user.id.toString()) {
      return res.status(403).json({ message: "Access denied" });
    }

    req.note = note;
    next();
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Access denied" });
    }
    next();
  };
};

module.exports = {
  authorizeNoteAccess,
  authorizeRoles
};
