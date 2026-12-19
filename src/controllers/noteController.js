const { readFile, writeFile } = require("../utils/storage");

const { getNextId } = require("../utils/helper");

async function getAllNotes(req, res) {
  try {
    const notes = await readFile();
    return res.status(200).json({
      success: true,
      results: notes.length,
      data: notes,
    });
  } catch (error) {
    console.error("Failed to retrieve notes:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve notes.",
    });
  }
}

async function getNoteById(req, res) {
  try {
    const noteId = Number(req.params?.id) || 0;

    if (!Number.isSafeInteger(noteId) || noteId <= 0) {
      return res.status(400).json({
        message: "Invalid Id",
      });
    }

    const notes = await readFile();

    const requestedNote = notes.find((note) => note.id === noteId);

    if (!requestedNote) {
      return res.status(404).json({
        message: "Not Found!",
      });
    }

    return res.status(200).json({
      note: requestedNote,
    });
  } catch (error) {
    return res.status(404).json({
      message: "No Data Found!",
    });
  }
}

async function createNote(req, res) {
  try {
    const { title, content } = req.body ?? {};

    if (
      typeof title !== "string" ||
      !title.trim() ||
      typeof content !== "string" ||
      !content.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Title and content must be non-empty strings.",
      });
    }

    const notes = await readFile();
    const newId = getNextId(notes);
    const now = new Date().toISOString();

    const newNote = {
      id: newId,
      title: title.trim(),
      content: content.trim(),
      createdAt: now,
      updatedAt: now,
    };

    notes.push(newNote);

    await writeFile(notes);

    return res.status(201).json({
      success: true,
      data: newNote,
    });
  } catch (error) {
    console.error("Failed to create note:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create note.",
    });
  }
}


module.exports = { getAllNotes, getNoteById, createNote };
