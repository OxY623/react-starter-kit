// ============================================================
// server/index.js — точка входа бэкенда
// Запускает Express-сервер и раздаёт статический билд фронтенда
// ============================================================

import express from 'express'; // Фреймворк для создания HTTP-сервера
import http from 'node:http'; // HTTP-модуль Node.js
import path from 'node:path'; // Утилита для работы с путями (node built-in)
import { fileURLToPath } from 'node:url'; // Преобразование URL ES-модуля в путь
import routes from './routes/index.js'; // Пользовательские роуты (API, SPA fallback)

// В ES-модулях нет переменной __dirname, поэтому получаем её вручную:
// import.meta.url → "file:///home/.../server/index.js" → "/home/.../server"
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Создаём экземпляр Express-приложения
const app = express();

// 1. Раздаём статический билд фронтенда из папки dist/
// Все статические файлы (CSS, JS, картинки) будут доступны по '/'
app.use('/', express.static(path.join(__dirname, '..', 'dist')));

// 2. Подключаем пользовательские роуты (API + fallback для SPA)
app.use('/', routes);

// Определяем порт: из переменной окружения или по умолчанию 3000
const port = process.env.PORT || '3000';
app.set('port', port);

// Создаём HTTP-сервер на базе Express
const server = http.createServer(app);

// Запускаем сервер и выводим сообщение
server.listen(port, () => console.log(`Server Running on port http://localhost:${port}`));
