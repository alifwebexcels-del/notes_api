const express = require("express");

const router = express.Router();

const { getAllNotes } = require("../controllers/noteController");

router.get("/", getAllNotes);

module.exports = router;
