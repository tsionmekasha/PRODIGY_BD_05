const bookingService = require('../services/bookingService');

const bookRoom = async (req, res) => {
  try {
    const { room_id, check_in, check_out } = req.body;
    if (!room_id || !check_in || !check_out) {
      return res.status(400).json({ message: 'Missing required fields.' });
    }
    const booking = await bookingService.createBooking(
      req.user.userId,
      room_id,
      check_in,
      check_out
    );
    res.status(201).json(booking);
  } catch (err) {
    res.status(400).json({ message: err.message || 'Booking failed.' });
  }
};

module.exports = { bookRoom };
