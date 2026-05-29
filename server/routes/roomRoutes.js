const express = require("express");
const Room = require("../models/Room");

const router = express.Router();

// Test Route
router.get("/test", (req, res) => {
  res.send("room routes working");
});

// Create Room
router.post("/create", async (req, res) => {
  try {
    const pin = Math.floor(
      100000 + Math.random() * 900000
    ).toString();

    const room = await Room.create({
      pin
    });

    res.json(room);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: error.message
    });

  }
});

// Join Room
router.post("/join", async (req, res) => {
  try {

    const { pin, nickname } = req.body;

    const room = await Room.findOne({
      pin
    });

    if (!room) {
      return res.status(404).json({
        message: "Room not found"
      });
    }

    room.participants.push({
      nickname
    });

    await room.save();

    res.json(room);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: error.message
    });

  }
});

// Get Room Details
router.get("/:pin", async (req, res) => {
  try {

    const room = await Room.findOne({
      pin: req.params.pin
    });

    if (!room) {
      return res.status(404).json({
        message: "Room not found"
      });
    }

    res.json(room);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: error.message
    });

  }
});

// Start Quiz
router.post("/:pin/start", async (req, res) => {
  try {

    const room = await Room.findOne({
      pin: req.params.pin
    });

    if (!room) {
      return res.status(404).json({
        message: "Room not found"
      });
    }

    room.state = "QUESTION";

    await room.save();

    res.json(room);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      error: error.message
    });

  }
});

module.exports = router;