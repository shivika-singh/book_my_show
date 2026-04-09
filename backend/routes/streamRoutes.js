const express = require('express');
const router = express.Router();
const { getStreams, getStreamById } = require('../controllers/streamController');

router.get('/', getStreams);
router.get('/:id', getStreamById);

module.exports = router;
