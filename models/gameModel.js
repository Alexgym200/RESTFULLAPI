const mongoose = require("mongoose");

const gameSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  genre: String,
  rating: {
    type: Number,
    min: 0,
    max: 10
  },
  price: Number,
  releaseYear: Number
});

module.exports = mongoose.model("Game", gameSchema);
