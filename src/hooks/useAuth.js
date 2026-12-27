// ============================================================
// src/hooks/useAuth.js — хук для работы с авторизацией
// Предоставляет данные пользователя, login, logout
// ============================================================

import { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { APP_TOKEN } from '../api/Constants';
import AuthenticationAPI from '../api/AuthenticationAPI';

export default function useAuth() {
  const navigate = useNavigate();

  // Проверка: авторизован ли пользователь
  const isAuthenticated = APP_TOKEN.notEmpty;

  // Выход — очищает токены и перенаправляет на логин
  const logout = useCallback(() => {
    APP_TOKEN.remove();
    navigate('/login', { replace: true });
  }, [navigate]);

  // Вход — вызывает API и сохраняет токены
  const login = useCallback(
    async (credentials) => {
      const data = await AuthenticationAPI.onLogin(credentials);

      // Ожидаем ответ: { accessToken, refreshToken }
      APP_TOKEN.set({
        token: data.accessToken || data.token,
        refreshToken: data.refreshToken,
      });

      navigate('/auth', { replace: true });
      return data;
    },
    [navigate],
  );

  return {
    isAuthenticated,
    login,
    logout,
  };
}
