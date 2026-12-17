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

module.exports = { getAllNotes };
