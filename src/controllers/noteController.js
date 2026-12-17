const { readFile } = require("../utils/storage");

async function getAllNotes(req, res) {
  try {
    const notes = await readFile();
    return res.status(200).json({
      success: true,
      results: notes.length,
      data: notes,
    });
  } catch (error) {
    return res.status(404).json({
      message: "No Data Found",
    });
  }
}

async function getNoteById(req, res) {
  const noteId = Number(req.params.id);
  try {
    const notes = await readFile();
    if (!Number.isSafeInteger(noteId) || noteId <= 0) {
      return res.status(400).json({
        message: "Invalid Id",
      });
    }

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

module.exports = { getAllNotes, getNoteById };
