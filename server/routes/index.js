import path from 'node:path';
import { Router } from 'express';
import { fileURLToPath } from 'node:url';

const router = Router();
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// SPA fallback: every unknown browser route returns index.html.
router.get('/*splat', (req, res) => {
  const route = path.join(__dirname, '..', '..', 'dist', 'index.html');
  res.sendFile(route);
});

export default router;
