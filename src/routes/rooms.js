const express = require('express');
const router = express.Router();
const roomController = require('../controllers/roomController');
const authMiddleware = require('../middlewares/authMiddleware');

router.post('/', authMiddleware, roomController.createRoom);
router.get('/:id', roomController.getRoom);
router.put('/:id', authMiddleware, roomController.updateRoom);
router.delete('/:id', authMiddleware, roomController.deleteRoom);
router.get('/my/listings', authMiddleware, roomController.getMyRooms);

module.exports = router;
