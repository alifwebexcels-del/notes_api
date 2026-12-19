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
    const noteId = Number(req.params?.id);

    if (!Number.isSafeInteger(noteId) || noteId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Id should be a valid positive number",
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
    console.error("Failed to retrieve note:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to retrieve note.",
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

async function updateNoteById(req, res) {
  try {
    const noteId = Number(req.params.id);
    const { title, content } = req.body ?? {};

    if (!Number.isSafeInteger(noteId) || noteId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Id should be a valid positive number",
      });
    }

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
    const index = notes.findIndex((note) => Number(note?.id) === noteId);

    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: `Note with id ${noteId} not found`,
      });
    }

    const updatedNote = {
      ...notes[index],
      title: title.trim(),
      content: content.trim(),
      updatedAt: new Date().toISOString(),
    };

    const newNotes = notes.map((note, i) => (i === index ? updatedNote : note));
    await writeFile(newNotes);

    return res.status(200).json({
      success: true,
      data: updatedNote,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Failed to update note",
    });
  }
}

async function deleteNoteById(req, res) {
  try {
    const noteId = Number(req.params.id);

    if (!Number.isSafeInteger(noteId) || noteId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Id should be a valid positive number",
      });
    }

    const notes = await readFile();

    const noteToDelete = notes.findIndex((note) => note?.id === noteId);

    if (noteToDelete === -1) {
      return res.status(404).json({
        success: false,
        message: `Note with id ${noteId} not found`,
      });
    }
    // const newNotes = notes.map(note => noteId?.id)

    const updatedNote = notes.filter((note) => note?.id !== noteId);

    await writeFile(updatedNote);

    return res.status(200).json({
      success: true,
      data: updatedNote,
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Failed to delete note",
    });
  }
}

module.exports = {
  getAllNotes,
  getNoteById,
  createNote,
  updateNoteById,
  deleteNoteById,
};
