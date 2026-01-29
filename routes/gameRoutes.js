const express = require("express");
const router = express.Router();
const gameController = require("../controllers/gameController");
const { protect } = require("../middleware/authMiddleware"); // σωστό import

// Aggregate routes (χωρίς token)
router.get("/top", gameController.getTopGames);
router.get("/genre", gameController.getGamesByGenre);

// CRUD routes
router
  .route("/")
  .get(gameController.getAllGames)
  .post(protect, gameController.createGame); 

router
  .route("/:id")
  .get(gameController.getGame)
  .patch(protect, gameController.updateGame)  
  .delete(protect, gameController.deleteGame); 

module.exports = router;
