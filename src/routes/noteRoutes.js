const express = require("express");

const router = express.Router();

const { getAllNotes, getNoteById } = require("../controllers/noteController");

router.get("/", getAllNotes);
router.get("/:id", getNoteById);

module.exports = router;
