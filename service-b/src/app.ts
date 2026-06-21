import express from 'express';
import aggregateRoutes from './routes/aggregateRoutes';
import { errorHandler } from './middlewares/errorHandler';

const app = express();
app.use(express.json());

app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/', aggregateRoutes);

app.use(errorHandler);

export default app;
