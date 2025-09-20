const roomService = require('../services/roomService');

const createRoom = async (req, res) => {
  try {
    const { title, description, price, location, max_guests } = req.body;
    if (!title || !price || !location || !max_guests) {
      return res.status(400).json({ message: 'Missing required fields.' });
    }
    const room = await roomService.createRoom({
      user_id: req.user.userId,
      title,
      description,
      price,
      location,
      max_guests,
    });
    res.status(201).json(room);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};

const getRoom = async (req, res) => {
  try {
    const room = await roomService.getRoomById(req.params.id);
    if (!room) return res.status(404).json({ message: 'Room not found.' });
    res.json(room);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};

const updateRoom = async (req, res) => {
  try {
    const room = await roomService.getRoomById(req.params.id);
    if (!room) return res.status(404).json({ message: 'Room not found.' });
    if (room.user_id !== req.user.userId) {
      return res.status(403).json({ message: 'Unauthorized.' });
    }
    const updated = await roomService.updateRoom(req.params.id, req.body);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};

const deleteRoom = async (req, res) => {
  try {
    const room = await roomService.getRoomById(req.params.id);
    if (!room) return res.status(404).json({ message: 'Room not found.' });
    if (room.user_id !== req.user.userId) {
      return res.status(403).json({ message: 'Unauthorized.' });
    }
    await roomService.deleteRoom(req.params.id);
    res.json({ message: 'Room deleted.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};

const getMyRooms = async (req, res) => {
  try {
    const rooms = await roomService.getRoomsByUser(req.user.userId);
    res.json(rooms);
  } catch (err) {
    res.status(500).json({ message: 'Server error.' });
  }
};

module.exports = {
  createRoom,
  getRoom,
  updateRoom,
  deleteRoom,
  getMyRooms,
};
