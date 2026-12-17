const getAllNotes = (req, res) => {
  const notes = [];

  return res.status(200).json({
    success: true,
    results: notes.length,
    data: notes,
  });
};

module.exports = { getAllNotes };
