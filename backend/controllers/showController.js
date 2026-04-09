const Show = require('../models/Show');
const Theater = require('../models/Theater');
const Movie = require('../models/Movie');

const getShowsByMovie = async (req, res) => {
  try {
    const shows = await Show.find({ movie: req.params.movieId })
                            .populate('theater', 'name city address');
    res.json(shows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getShowById = async (req, res) => {
  try {
    const show = await Show.findById(req.params.id)
                           .populate('theater', 'name city address')
                           .populate('movie', 'title genre language duration');
    if (show) {
      res.json(show);
    } else {
      res.status(404).json({ message: 'Show not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getTheaters = async (req, res) => {
  try {
    const theaters = await Theater.find({});
    res.json(theaters);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getShowsByMovie, getShowById, getTheaters };
