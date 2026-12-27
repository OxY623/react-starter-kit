// ============================================================
// src/api/bookingAPI.js — методы для работы с бронированиями
// ============================================================

import api from './client';

export default {
  // Получить список всех бронирований текущего пользователя
  getList: async () => {
    const { data } = await api.get('/booking/list');
    return data;
  },

  // Получить одно бронирование по ID
  getById: async (id) => {
    const { data } = await api.get(`/booking/${id}`);
    return data;
  },
};
