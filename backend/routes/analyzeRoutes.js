import express from 'express';
import { analyzeResume, analyzeQuery } from '../controllers/analyzeController.js';
import { protect } from '../middleware/auth.js';
import upload from '../middleware/upload.js';

const router = express.Router();

router.post('/resume', protect, upload.single('resume'), analyzeResume);
router.post('/query', protect, analyzeQuery);

export default router;
