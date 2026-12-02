import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { connectDatabase } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import investigationRoutes from './routes/investigationRoutes.js';

const app = express();
app.disable('x-powered-by');
app.use(helmet());
const allowedOrigins = [...new Set([
  ...String(process.env.CLIENT_ORIGIN || 'http://localhost:5173').split(',').map((origin) => origin.trim()).filter(Boolean),
  'https://mamathivennila07.github.io'
])];
app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: '32kb' }));
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, limit: 120, standardHeaders: 'draft-7', legacyHeaders: false }));
app.get('/api/health', (_req, res) => res.json({ status: 'ok', service: 'ai-mystery-room-api' }));
app.use('/api/auth', authRoutes);
app.use('/api/investigations', investigationRoutes);
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));
app.use((error, _req, res, _next) => {
  console.error('Request failed', { status: error.status || 500, name: error.name || 'Error' });
  res.status(error.status || 500).json({ message: error.status ? error.message : 'Internal server error' });
});
const port = Number(process.env.PORT) || 5000;
if (process.env.NODE_ENV !== 'test') {
  connectDatabase().then(() => app.listen(port, '0.0.0.0', () => console.log(`API listening on ${port}`)))
    .catch((error) => { console.error('Database connection failed:', error.message); process.exit(1); });
}
export default app;


