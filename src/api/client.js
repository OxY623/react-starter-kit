// ============================================================
// src/api/client.js — Axios-клиент с интерцепторами
// Автоматически подставляет токен, обрабатывает ошибки и refresh
// ============================================================

import axios from 'axios';
import { API_URL, APP_TOKEN } from './Constants';

// Создаём экземпляр Axios с базовыми настройками
const api = axios.create({
  baseURL: API_URL,
  timeout: 10000, // 10 секунд таймаут
});

// Состояние: предотвращает множественные refresh-запросы одновременно
let isRefreshing = false;
let failedQueue = [];

// Внутренняя функция обработки ошибок очереди
const processQueue = (error, token = null) => {
  failedQueue.forEach((item) => {
    if (error) {
      item.reject(error);
    } else {
      item.resolve(token);
    }
  });
  failedQueue = [];
  isRefreshing = false;
};

// ========== Интерцептор запросов ==========
// Автоматически добавляет Authorization заголовок к каждому запросу
api.interceptors.request.use(
  (config) => {
    const { token } = APP_TOKEN.get();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// ========== Интерцептор ответов ==========
// Перехватывает 401 и пытается обновить токен
api.interceptors.response.use(
  (response) => response, // Успешный ответ — возвращаем как есть

  async (error) => {
    const { config, response } = error;

    // Если нет ответа или это не 401 — сразу бросаем ошибку
    if (!config || response?.status !== 401) {
      return Promise.reject(error);
    }

    const originalRequest = config;

    // Если уже пробовали refresh — бросаем ошибку (logout)
    if (originalRequest._retry) {
      APP_TOKEN.remove(); // Очищаем токены — пользователь не авторизован
      return Promise.reject(error);
    }

    // Если refresh уже идёт — ставим запрос в очередь
    if (isRefreshing) {
      return new Promise((resolve, reject) => {
        failedQueue.push({ resolve, reject });
      })
        .then((token) => {
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return api(originalRequest);
        })
        .catch((err) => Promise.reject(err));
    }

    originalRequest._retry = true;
    isRefreshing = true;

    try {
      const { refreshToken } = APP_TOKEN.get();

      // Пытаемся обновить токен через API
      const refreshResponse = await axios.post(`${API_URL}/auth/refresh`, {
        refreshToken,
      });

      const { accessToken, refreshToken: newRefreshToken } = refreshResponse.data;

      // Сохраняем новые токены
      APP_TOKEN.set({ token: accessToken, refreshToken: newRefreshToken });

      // Обновляем заголовок и повторяем оригинальный запрос
      originalRequest.headers.Authorization = `Bearer ${accessToken}`;

      processQueue(null, accessToken);
      return api(originalRequest);
    } catch (refreshError) {
      // Refresh не удался — очищаем токены и обрабатываем ошибку
      APP_TOKEN.remove();
      processQueue(refreshError, null);
      return Promise.reject(refreshError);
    }
  },
);

export default api;
