const express = require("express");

const router = express.Router();

const {
  getAllNotes,
  getNoteById,
  createNote,
  updateNoteById,
  deleteNoteById,
} = require("../controllers/noteController");

router.get("/", getAllNotes);
router.get("/:id", getNoteById);

router.post("/", createNote);

router.put("/:id", updateNoteById);

router.delete("/:id", deleteNoteById);

module.exports = router;
