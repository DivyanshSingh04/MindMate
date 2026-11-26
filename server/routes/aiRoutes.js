import express from 'express';
import { analyzeJournalEntry, analyzeFaceMood } from '../controllers/aiController.js';

const router = express.Router();

router.post('/analyze', analyzeJournalEntry);
router.post('/analyze-face', analyzeFaceMood);

export default router;
