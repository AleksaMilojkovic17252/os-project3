import { Router } from 'express';
import {
  createReading,
  getReadings,
  compute,
} from '../controllers/readingController';
import { validateBody, validateQuery } from '../middlewares/validate';
import { getReadingsQuerySchema, readingInputSchema } from '../schemas/reading';

const router = Router();

router.post('/readings', validateBody(readingInputSchema), createReading);
router.get('/readings', validateQuery(getReadingsQuerySchema), getReadings);
router.get('/compute', compute);

export default router;
