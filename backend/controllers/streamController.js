const Stream = require('../models/Stream');

const getStreams = async (req, res) => {
  try {
    const streams = await Stream.find({});
    res.json(streams);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getStreamById = async (req, res) => {
  try {
    const stream = await Stream.findById(req.params.id);
    if (stream) {
      res.json(stream);
    } else {
      res.status(404).json({ message: 'Stream not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getStreams, getStreamById };
