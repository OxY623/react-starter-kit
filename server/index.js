import express from 'express';
import path from 'node:path';
import http from 'node:http';
import { fileURLToPath } from 'node:url';
import routes from './routes/index.js';

// In modern Node projects, ES modules make imports easier to understand.
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

// Point static path to dist
app.use('/', express.static(path.join(__dirname, '..', 'dist')));

app.use('/', routes);

/** Get port from environment and store in Express. */
const port = process.env.PORT || '3000';
app.set('port', port);

/** Create HTTP server. */
const server = http.createServer(app);
/** Listen on provided port, on all network interfaces. */
server.listen(port, () => console.log(`Server Running on port ${port}`));
