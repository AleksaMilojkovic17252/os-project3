import express from 'express';
import readingRoutes from './routes/readingRoutes';
import { errorHandler } from './middlewares/errorHandler';

const app = express();
app.use(express.json());

app.get('/health', (_req, res) => res.json({ status: 'ok' }));
app.use('/', readingRoutes);

app.use(errorHandler);

export default app;
