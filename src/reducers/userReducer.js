// ============================================================
// src/reducers/userReducer.js — редьюсер состояния пользователя
// Хранит данные текущего пользователя и список бронирований
// ============================================================

import * as actionTypes from '../actions/actionTypes';

const initialState = {
  user: null,            // Данные текущего пользователя (null = не авторизован)
  bookingList: [],       // Список бронирований
  loading: false,        // Флаг загрузки данных
  error: null,           // Последняя ошибка
};

export default function (state = initialState, action = { type: '' }) {
  switch (action.type) {
    // ========== Пользователь ==========

    case actionTypes.SET_USER:
      return { ...state, user: action.payload };

    case actionTypes.GET_USER:
      return { ...state, user: action.payload };

    case actionTypes.CLEAR_USER:
      return { ...state, user: null, error: null };

    // ========== Бронирования ==========

    case actionTypes.SET_BOOKING_LIST:
      return { ...state, bookingList: action.payload };

    case actionTypes.GET_BOOKING_LIST:
      return { ...state, bookingList: action.payload };

    case actionTypes.CLEAR_BOOKING_LIST:
      return { ...state, bookingList: [] };

    // ========== Состояние загрузки ==========

    case actionTypes.REQUEST_START:
      return { ...state, loading: true, error: null };

    case actionTypes.REQUEST_END:
      return { ...state, loading: false };

    case actionTypes.REQUEST_ERROR:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
}
