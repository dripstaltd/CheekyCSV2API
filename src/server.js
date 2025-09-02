// server.js
import express from 'express';
import cors from 'cors';
import csvRouter from './routes/csv.router.js';

const app = express();

// CORS
app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(',').map((s) => s.trim()) || true,
    methods: ['GET', 'HEAD', 'OPTIONS']
  })
);

// Health check
app.get('/health', (_req, res) => res.json({ ok: true }));

// CSV routes
app.use('/api/csv', csvRouter);

// Export app for testing
export default app;

// Start server only if run directly (not when imported for tests)
if (process.env.NODE_ENV !== 'test') {
  const PORT = Number(process.env.PORT) || 3000;
  app.listen(PORT, () => {
    console.log(`🚀 CSV API running on http://localhost:${PORT}`);
  });
}
