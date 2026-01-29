const Game = require("../models/gameModel");

/**
 * GET /api/games
 * Get all games
 */
exports.getAllGames = async (req, res) => {
  try {
    const games = await Game.find();
    res.status(200).json(games);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * GET /api/games/:id
 * Get single game by ID
 */
exports.getGame = async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);

    if (!game) {
      return res.status(404).json({ message: "Game not found" });
    }

    res.status(200).json(game);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * POST /api/games
 * Create new game (protected)
 */
exports.createGame = async (req, res) => {
  try {
    const newGame = await Game.create(req.body);

    res.status(201).json({
      status: "success",
      message: "Game created successfully",
      data: newGame
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

/**
 * PATCH /api/games/:id
 * Update game
 */
exports.updateGame = async (req, res) => {
  try {
    const game = await Game.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!game) {
      return res.status(404).json({ message: "Game not found" });
    }

    res.status(200).json({
      status: "success",
      message: "Game updated successfully",
      data: game
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

/**
 * DELETE /api/games/:id
 * Delete game (protected)
 */
exports.deleteGame = async (req, res) => {
  try {
    const game = await Game.findByIdAndDelete(req.params.id);

    if (!game) {
      return res.status(404).json({
        status: "fail",
        message: "Game not found"
      });
    }

    res.status(200).json({
      status: "success",
      message: "Game deleted successfully"
    });
  } catch (err) {
    res.status(500).json({
      status: "error",
      message: "Failed to delete game"
    });
  }
};

/**
 * GET /api/games/top
 * Top 5 games by rating
 */
exports.getTopGames = async (req, res) => {
  try {
    const games = await Game.find()
      .sort({ rating: -1 })
      .limit(5);

    res.status(200).json(games);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

/**
 * GET /api/games/genre
 * Games grouped by genre
 */
exports.getGamesByGenre = async (req, res) => {
  try {
    const games = await Game.aggregate([
      {
        $group: {
          _id: "$genre",
          games: {
            $push: {
              title: "$title",
              rating: "$rating",
              price: "$price",
              releaseYear: "$releaseYear"
            }
          }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.status(200).json(games);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
