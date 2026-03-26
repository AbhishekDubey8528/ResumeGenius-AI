import express from 'express';
import { getUserHistory, getHistoryById } from '../controllers/historyController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.route('/').get(protect, getUserHistory);
router.route('/:id').get(protect, getHistoryById);

export default router;
