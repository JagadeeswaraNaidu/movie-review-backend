import Movie from "../models/Movie.js";
import Review from "../models/Review.js";

// Add Movie (Admin Only)
export const addMovie = async (req, res) => {
  try {
    if (req.user.role !== "admin")
      return res.status(403).json({ message: "Admin only" });

    const movie = await Movie.create(req.body);
    res.status(201).json(movie);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Movies with Pagination + Filtering
export const getMovies = async (req, res) => {
  try {
    const { page = 1, limit = 10, genre, year, rating } = req.query;

    const filter = {};

    if (genre) filter.genre = genre;
    if (year) filter.releaseYear = Number(year);
    if (rating) filter.averageRating = { $gte: Number(rating) };

    const movies = await Movie.find(filter)
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    const total = await Movie.countDocuments(filter);

    res.json({
      total,
      page: Number(page),
      movies
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Single Movie with Reviews
export const getMovieById = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie)
      return res.status(404).json({ message: "Movie not found" });

    const reviews = await Review.find({ movie: movie._id })
      .populate("user", "username");

    res.json({ movie, reviews });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// Add Review
export const addReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;

    const movie = await Movie.findById(req.params.id);
    if (!movie)
      return res.status(404).json({ message: "Movie not found" });

    // Check if user already reviewed
    const existingReview = await Review.findOne({
      user: req.user._id,
      movie: movie._id
    });

    if (existingReview)
      return res.status(400).json({ message: "You already reviewed this movie" });

    const review = await Review.create({
      user: req.user._id,
      movie: movie._id,
      rating,
      comment
    });

    // Recalculate average rating
    const reviews = await Review.find({ movie: movie._id });

    const avg =
      reviews.reduce((acc, item) => acc + item.rating, 0) /
      reviews.length;

    movie.averageRating = avg.toFixed(1);
    await movie.save();

    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};