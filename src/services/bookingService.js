const pool = require('../configs/db');

const isRoomAvailable = async (room_id, check_in, check_out) => {
  const result = await pool.query(
    `SELECT 1 FROM bookings WHERE room_id = $1 AND NOT (check_out < $2 OR check_in > $3)`,
    [room_id, check_in, check_out]
  );
  return result.rowCount === 0;
};

const createBooking = async (user_id, room_id, check_in, check_out) => {
  const available = await isRoomAvailable(room_id, check_in, check_out);
  if (!available) throw new Error('Room is not available for the selected dates.');
  const result = await pool.query(
    'INSERT INTO bookings (user_id, room_id, check_in, check_out) VALUES ($1, $2, $3, $4) RETURNING *',
    [user_id, room_id, check_in, check_out]
  );
  return result.rows[0];
};

module.exports = {
  createBooking,
  isRoomAvailable,
};
