const mongoose = require("mongoose");

const RoomSchema = new mongoose.Schema({
  pin: {
    type: String,
    required: true
  },

  state: {
    type: String,
    default: "LOBBY"
  },

  participants: [
    {
      nickname: String,
      score: {
        type: Number,
        default: 0
      }
    }
  ]
});

module.exports = mongoose.model("Room", RoomSchema);