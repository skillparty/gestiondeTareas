import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import morgan from 'morgan';
import { router as authRouter } from './routes/auth.routes.js';
import { router as taskRouter } from './routes/task.routes.js';
import { router as categoryRouter } from './routes/category.routes.js';
import { router as tagRouter } from './routes/tag.routes.js';
import { router as commentRouter } from './routes/comment.routes.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { authMiddleware } from './middlewares/authMiddleware.js';

const app = express();
app.use(cors());
app.use(helmet());
app.use(express.json());
app.use(morgan('dev'));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 300 }));

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.use('/api/auth', authRouter);
app.use('/api/tasks', authMiddleware, taskRouter);
app.use('/api/categories', authMiddleware, categoryRouter);
app.use('/api/tags', authMiddleware, tagRouter);
app.use('/api/comments', authMiddleware, commentRouter);

app.use(errorHandler);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API running on :${PORT}`));
