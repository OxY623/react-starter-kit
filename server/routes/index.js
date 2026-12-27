// ============================================================
// server/routes/index.js — роуты сервера
// Обрабатывает все запросы и отдаёт index.html для SPA
// ============================================================

import path from 'node:path';               // Работа с путями
import { Router } from 'express';           // Express Router для группировки маршрутов
import { fileURLToPath } from 'node:url';   // Получить __dirname в ES-модулях

// Создаём экземпляр Router — отдельный модуль маршрутизации
const router = Router();

// Получаем __dirname для ES-модулей
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// SPA fallback: любой запрос, который не совпал с API, отдаёт index.html
// Это нужно для React Router — фронтенд сам определяет, какой компонент показать
// Пример: /about, /profile, /dashboard → всегда index.html
router.get('/*splat', (req, res) => {
  // Путь к index.html: server/routes/ → ../dist/index.html
  const route = path.join(__dirname, '..', '..', 'dist', 'index.html');
  res.sendFile(route);
});

export default router;
