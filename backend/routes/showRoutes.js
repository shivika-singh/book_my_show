const express = require('express');
const router = express.Router();
const { getShowsByMovie, getShowById, getTheaters } = require('../controllers/showController');

router.get('/theaters', getTheaters);
router.get('/movie/:movieId', getShowsByMovie);
router.get('/:id', getShowById);

module.exports = router;
