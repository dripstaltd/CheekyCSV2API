// Router: handles /api/csv/* endpoints
// Keeps routing separate from app + service logic.

import { Router } from 'express';
import path from 'path';
import fs from 'fs';
import { streamCsvAsJsonArray } from '../services/csvStream.service.js';

const router = Router();

// Folder where CSV files are stored (default: ./data)
const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), 'data');

// GET /api/csv/:file
// Streams a CSV file as JSON
router.get('/:file', (req, res) => {
  // Ensure ".csv" extension
  const reqName = req.params.file.endsWith('.csv')
    ? req.params.file
    : `${req.params.file}.csv`;
  const filePath = path.join(DATA_DIR, reqName);

  // 404 if missing
  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: 'File not found', file: reqName });
  }

  // Stream response
  streamCsvAsJsonArray(filePath, res, { header: true, skipEmptyLines: true });
});

export default router;
