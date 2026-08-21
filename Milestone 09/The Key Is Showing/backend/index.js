import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { summarizeNotes } from './services/aiService.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '100kb' }));
app.use(express.static(path.join(__dirname, '../dist')));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/summarize', async (req, res) => {
  const { notes } = req.body ?? {};

  if (typeof notes !== 'string' || !notes.trim()) {
    return res.status(400).json({
      success: false,
      error: 'Notes must be a non-empty string.',
    });
  }

  try {
    const summary = await summarizeNotes(notes.trim());
    return res.json({ success: true, data: { summary } });
  } catch (error) {
    console.error('Summarization request failed:', error.message);
    return res.status(502).json({
      success: false,
      error: 'Unable to summarize notes right now.',
    });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});

export default app;

if (!process.env.VITEST) {
  // The server starts above when run directly with Node.
}

export { app };

void __dirname;
void __filename;
void path;
void fileURLToPath;
