# Hotel Booking Platform Backend API

This is a Node.js Express backend API for a hotel booking platform. It supports user authentication, hotel room management, searching/filtering rooms, and booking functionality, all backed by PostgreSQL.

## Features

- User registration and login (JWT authentication)
- CRUD operations for hotel room listings
- Search and filter available rooms by location, price, guests, and date range
- Room booking with date conflict prevention
- Input validation and error handling

## Setup

1. Clone the repository and install dependencies:
   ```bash
   npm install
   ```
2. Create a `.env` file with your PostgreSQL and JWT credentials:
   ```env
   DB_USER=your_db_user
   DB_PASSWORD=your_db_password
   DB_HOST=localhost
   DB_NAME=hotel_booking
   DB_PORT=5432
   JWT_SECRET=your_jwt_secret
   PORT=5000
   ```
3. Create the database tables using the SQL files in `src/models/` (run in pgAdmin Query Tool):
   - `user.sql`
   - `room.sql`
   - `booking.sql`
4. Start the server:
   ```bash
   npm run dev
   # or
   node server.js
   ```

## Endpoints & Examples

### Auth

- **Register:** `POST /api/auth/register`
  ```json
  {
    "name": "Test User",
    "email": "test@example.com",
    "password": "yourpassword"
  }
  ```
- **Login:** `POST /api/auth/login`
  ```json
  {
    "email": "test@example.com",
    "password": "yourpassword"
  }
  ```

### Rooms

- **Create Room:** `POST /api/rooms` (Auth required)
  ```json
  {
    "title": "Deluxe Suite",
    "description": "Spacious room with sea view.",
    "price": 150.0,
    "location": "Addis Ababa",
    "max_guests": 2
  }
  ```
- **Get Room:** `GET /api/rooms/:id`
- **Update Room:** `PUT /api/rooms/:id` (Auth, owner only)
- **Delete Room:** `DELETE /api/rooms/:id` (Auth, owner only)
- **Get My Listings:** `GET /api/rooms/my/listings` (Auth)

### Search

- **Search Rooms:** `GET /api/search`
  - Query params: `location`, `price_min`, `price_max`, `max_guests`, `check_in`, `check_out`
  - Example:
    ```
    /api/search?location=Addis%20Ababa&price_min=100&price_max=200&max_guests=2&check_in=2025-09-20&check_out=2025-09-22
    ```

### Bookings

- **Book Room:** `POST /api/bookings` (Auth required)
  ```json
  {
    "room_id": 1,
    "check_in": "2025-09-20",
    "check_out": "2025-09-22"
  }
  ```

## Notes

- All authenticated endpoints require the header: `Authorization: Bearer <your_jwt_token>`
- Error responses use standard HTTP status codes and JSON messages.
