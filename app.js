import 'dotenv/config';
import express from 'express';
import { connectDB } from './config/db.js';
import { bookRouter } from './routes/bookRoutes.js';

const app = express();
app.use(express.json());
app.use((err, _req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Invalid JSON payload' });
  }
  next(err);
});

const PORT = 3000;

try {
  app.listen(PORT, async () => {
    await connectDB();
    console.log(`Connected to DB and listening on port ${PORT}`);
  });
} catch (err) {
  console.error(`Failed to connect to DB ${err}`);
  process.exit(1);
}

// routes
app.use('/api/v1/books', bookRouter);
