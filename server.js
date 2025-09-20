require('dotenv').config();
const express = require('express');
const app = express();
const authRoutes = require('./src/routes/auth');

const roomRoutes = require('./src/routes/rooms');

const searchRoutes = require('./src/routes/search');

const bookingRoutes = require('./src/routes/bookings');

app.use(express.json());

app.use('/api/auth', authRoutes);

app.use('/api/rooms', roomRoutes);

app.use('/api/search', searchRoutes);

app.use('/api/bookings', bookingRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
