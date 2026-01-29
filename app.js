const express = require("express");
const gameRoutes = require("./routes/gameRoutes");
const userRoutes = require("./routes/userRoutes"); 

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "API is running"
  });
});

app.use("/api/users", userRoutes);
app.use("/api/games", gameRoutes);

module.exports = app;
