// ============================================================
// src/api/AuthenticationAPI.js — методы авторизации
// Логин, валидация, refresh токена
// ============================================================

import api from './client';

export default {
  // Вход пользователя по логину/паролю
  // Возвращает: { accessToken, refreshToken }
  onLogin: async (payload) => {
    const { data } = await api.post('/auth/login', payload);
    return data;
  },

  // Валидация токена (проверка что токен действителен)
  // Возвращает: данные пользователя
  onValidate: async () => {
    const { data } = await api.get('/auth/validate');
    return data;
  },

  // Обновление токена по refresh_token
  // Возвращает: { accessToken, refreshToken }
  onRefresh: async (refreshToken) => {
    const { data } = await api.post('/auth/refresh', { refreshToken });
    return data;
  },
};
