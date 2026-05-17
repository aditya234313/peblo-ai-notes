const express = require("express");

const Note = require("../models/Note");

const authmiddleware = require("../middleware/authmiddleware");

const router = express.Router();

router.post("/", authmiddleware, async (req, res) => {

  try {

    const { title, content } = req.body;

    const note = await Note.create({
      title,
      content,
      user: req.user.id,
    });

    res.status(201).json(note);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});

router.get("/", authmiddleware, async (req, res) => {

  try {

    const notes = await Note.find({
      user: req.user.id,
    });

    res.json(notes);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});

router.put("/:id", authmiddleware, async (req, res) => {

  try {

    const updatedNote = await Note.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedNote);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});

router.delete("/:id", authmiddleware, async (req, res) => {

  try {

    await Note.findByIdAndDelete(req.params.id);

    res.json({
      message: "Note deleted",
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

});

module.exports = router;