const express = require("express");

const app = express();

const noteRoutes = require("./routes/noteRoutes");

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "Notes API is running",
  });
});

app.use("/api/notes", noteRoutes);

module.exports = { app };
