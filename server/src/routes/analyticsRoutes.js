import { Router } from 'express';
import { funnelSummary, sourceBreakdown } from '../controllers/analyticsController.js';

const router = Router();

router.get('/funnel', funnelSummary);
router.get('/sources', sourceBreakdown);

export default router;
