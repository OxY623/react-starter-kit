// ============================================================
// src/actions/bookingActions.js — экшены для работы с бронированиями
// ============================================================

import * as actionTypes from './actionTypes';
import bookingAPI from '../api/bookingAPI';

// Загрузка списка бронирований
export function onLoadBookingList() {
  return async (dispatch) => {
    try {
      dispatch({ type: actionTypes.REQUEST_START });

      const list = await bookingAPI.getList();

      dispatch({ type: actionTypes.SET_BOOKING_LIST, payload: list });
      dispatch({ type: actionTypes.REQUEST_END });

      return list;
    } catch (error) {
      dispatch({ type: actionTypes.REQUEST_ERROR, payload: error.message });
      return error;
    }
  };
}

// Очистка списка бронирований
export function onClearBookingList() {
  return { type: actionTypes.CLEAR_BOOKING_LIST };
}
