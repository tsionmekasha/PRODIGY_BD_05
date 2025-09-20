const searchService = require('../services/searchService');

const searchRooms = async (req, res) => {
  try {
    const filters = {
      location: req.query.location,
      price_min: req.query.price_min,
      price_max: req.query.price_max,
      max_guests: req.query.max_guests,
      check_in: req.query.check_in,
      check_out: req.query.check_out,
    };
    const rooms = await searchService.searchRooms(filters);
    res.json(rooms);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};

module.exports = { searchRooms };
