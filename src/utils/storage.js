const fs = require("node:fs/promises");
const path = require("node:path");

const dataFile = path.join(__dirname, "../../data/notes.json");

async function readFile() {
  try {
    const data = await fs.readFile(dataFile, "utf-8");
    const parsedData = JSON.parse(data);

    if (!Array.isArray(parsedData)) {
      throw new Error("Invalid notes file: expected an array.");
    }

    return parsedData;
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }

    throw error;
  }
}

async function writeFile(notes = []) {
  if (!Array.isArray(notes)) {
    throw new TypeError("Notes must be an array.");
  }
  
  const dir = path.dirname(dataFile);

  await fs.mkdir(dir, { recursive: true });

  const notesJson = JSON.stringify(notes, null, 2);

  await fs.writeFile(dataFile, notesJson, "utf-8");
}

module.exports = {
  readFile,
  writeFile,
};
