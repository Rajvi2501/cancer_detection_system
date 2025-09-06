import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import path from 'path';
import { fileURLToPath } from 'url';
import { env } from './config/index.js';
import authRoutes from './routes/auth.routes.js';
import projectRoutes from './routes/projects.routes.js';
import contactRoutes from './routes/contact.routes.js';
import { notFound, errorHandler } from './middleware/error.js';
import statsRoutes from './routes/stats.routes.js';

const app = express();

// Security & utility
app.use(helmet());
app.use(morgan(env.isDev ? 'dev' : 'combined'));
app.use(
  cors({
    origin: "http://localhost:5173", // dev mode me frontend
    credentials: true,
  })
);
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));

// Rate limit
app.use('/api/', rateLimit({ windowMs: 60 * 1000, max: 120 }));

// Static uploads
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

// API Routes
app.get('/api/health', (req, res) =>
  res.json({ ok: true, env: env.nodeEnv })
);
app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/stats', statsRoutes);

// ✅ Serve Frontend build
const frontendPath = path.join(__dirname, '..', 'creative-front-fusion', 'dist');
app.use(express.static(frontendPath));

// Any unknown route → return frontend index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

// Error handlers
app.use(notFound);
app.use(errorHandler);

export default app;
