import User from "../models/User.js";

// Get User Profile
export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
      .populate("watchlist")
      .select("-password");

    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add to Watchlist
export const addToWatchlist = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user.watchlist.includes(req.params.movieId)) {
      user.watchlist.push(req.params.movieId);
      await user.save();
    }

    res.json({ message: "Added to watchlist" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Remove from Watchlist
export const removeFromWatchlist = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    user.watchlist = user.watchlist.filter(
      (movie) => movie.toString() !== req.params.movieId
    );

    await user.save();

    res.json({ message: "Removed from watchlist" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};