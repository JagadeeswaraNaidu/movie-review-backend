import express from "express";
import {
  getUserProfile,
  addToWatchlist,
  removeFromWatchlist
} from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/:id", protect, getUserProfile);
router.post("/:movieId/watchlist", protect, addToWatchlist);
router.delete("/:movieId/watchlist", protect, removeFromWatchlist);

export default router;