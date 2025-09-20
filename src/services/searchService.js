const pool = require('../configs/db');

const searchRooms = async (filters) => {
  let query = 'SELECT * FROM rooms WHERE 1=1';
  const params = [];

  if (filters.location) {
    params.push(filters.location);
    query += ` AND location = $${params.length}`;
  }
  if (filters.price_min) {
    params.push(filters.price_min);
    query += ` AND price >= $${params.length}`;
  }
  if (filters.price_max) {
    params.push(filters.price_max);
    query += ` AND price <= $${params.length}`;
  }
  if (filters.max_guests) {
    params.push(filters.max_guests);
    query += ` AND max_guests >= $${params.length}`;
  }
  // Date filtering: exclude rooms that are booked for the given range
  if (filters.check_in && filters.check_out) {
    params.push(filters.check_in);
    params.push(filters.check_out);
    query += ` AND id NOT IN (
      SELECT room_id FROM bookings
      WHERE NOT (check_out < $${params.length - 1} OR check_in > $${params.length})
    )`;
  }

  const result = await pool.query(query, params);
  return result.rows;
};

module.exports = { searchRooms };
