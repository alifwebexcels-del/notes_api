const express = require("express");

const router = express.Router();

const {
  getAllNotes,
  getNoteById,
  createNote,
  updateNoteById,
} = require("../controllers/noteController");

router.get("/", getAllNotes);
router.get("/:id", getNoteById);

router.post("/", createNote);

router.put("/:id", updateNoteById);

module.exports = router;
