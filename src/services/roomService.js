const pool = require('../configs/db');

const createRoom = async (room) => {
  const { user_id, title, description, price, location, max_guests } = room;
  const result = await pool.query(
    'INSERT INTO rooms (user_id, title, description, price, location, max_guests) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
    [user_id, title, description, price, location, max_guests]
  );
  return result.rows[0];
};

const getRoomById = async (id) => {
  const result = await pool.query('SELECT * FROM rooms WHERE id = $1', [id]);
  return result.rows[0];
};

const updateRoom = async (id, room) => {
  const { title, description, price, location, max_guests } = room;
  const result = await pool.query(
    'UPDATE rooms SET title = $1, description = $2, price = $3, location = $4, max_guests = $5 WHERE id = $6 RETURNING *',
    [title, description, price, location, max_guests, id]
  );
  return result.rows[0];
};

const deleteRoom = async (id) => {
  await pool.query('DELETE FROM rooms WHERE id = $1', [id]);
};

const getRoomsByUser = async (user_id) => {
  const result = await pool.query('SELECT * FROM rooms WHERE user_id = $1', [user_id]);
  return result.rows;
};

module.exports = {
  createRoom,
  getRoomById,
  updateRoom,
  deleteRoom,
  getRoomsByUser,
};
