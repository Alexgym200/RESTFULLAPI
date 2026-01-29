const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Game = require("../models/gameModel");
const games = require("../data/games.json");

dotenv.config();

const importData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Game.deleteMany(); // καθαρίζει παλιά δεδομένα
    await Game.insertMany(games);
    console.log("Data imported");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

importData();
