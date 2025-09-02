// Service: streams CSV files as JSON arrays using PapaParse
// Keeps parsing logic separate from Express routes.

import fs from 'fs';
import Papa from 'papaparse';

/**
 * Stream a CSV file to the Express response as a JSON array.
 * - Uses PapaParse's streaming mode (efficient for large files).
 * - Sends rows as they are parsed, not all at once in memory.
 *
 * @param {string} filePath - Absolute path to CSV file
 * @param {object} res - Express response object
 * @param {object} options - PapaParse options (header, skipEmptyLines)
 */
export function streamCsvAsJsonArray(
  filePath,
  res,
  { header = true, skipEmptyLines = true } = {}
) {
  // Tell client this is JSON
  res.setHeader('Content-Type', 'application/json; charset=utf-8');

  // JSON array opening
  res.write('[');

  let first = true; // tracks comma placement between objects

  const papaStream = Papa.parse(Papa.NODE_STREAM_INPUT, {
    header,
    skipEmptyLines
  });
  const input = fs.createReadStream(filePath, { encoding: 'utf8' });

  input
    .pipe(papaStream)
    .on('data', (row) => {
      if (!first) res.write(','); // add comma after first object
      first = false;
      res.write(JSON.stringify(row)); // stream one row
    })
    .on('finish', () => {
      res.write(']'); // close array
      res.end();
    })
    .on('error', (err) => {
      if (!res.headersSent) res.status(500);
      res.end(JSON.stringify({ error: err.message }));
    });
}
