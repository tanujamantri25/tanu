const Show = require('../models/Show');

// @desc    Get shows for a specific movie, optionally filtered by date
// @route   GET /api/shows/movie/:movieId
// @access  Public
const getShowsByMovie = async (req, res) => {
  try {
    const { date } = req.query;
    const { movieId } = req.params;
    
    let query = { movie: movieId };
    if (date) {
      query.date = date;
    }

    const shows = await Show.find(query).populate('movie');
    res.json(shows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get show by ID (including seat layout data)
// @route   GET /api/shows/:id
// @access  Public
const getShowById = async (req, res) => {
  try {
    const show = await Show.findById(req.params.id).populate('movie');
    if (!show) {
      return res.status(404).json({ message: 'Show not found' });
    }
    res.json(show);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getShowsByMovie,
  getShowById
};
