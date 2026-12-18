const express = require("express");

const router = express.Router();

const {
  getAllNotes,
  getNoteById,
  createNote,
} = require("../controllers/noteController");

router.get("/", getAllNotes);
router.get("/:id", getNoteById);

router.post("/", createNote);

module.exports = router;
