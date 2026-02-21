import express from "express";
import { addReview } from "../controllers/movieController.js";
import {
  addMovie,
  getMovies,
  getMovieById
} from "../controllers/movieController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", getMovies);
router.get("/:id", getMovieById);
router.post("/", protect, addMovie);
router.post("/:id/reviews", protect, addReview);

export default router;