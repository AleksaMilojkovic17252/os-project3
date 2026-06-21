import { Router } from 'express';
import { validateQuery } from '../middlewares/validate';
import { getAggregatesQuerySchema } from '../schemas/aggregate';
import { getAggregates } from '../controllers/aggregateController';

const router = Router();

router.get(
  '/aggregates',
  validateQuery(getAggregatesQuerySchema),
  getAggregates,
);

export default router;
