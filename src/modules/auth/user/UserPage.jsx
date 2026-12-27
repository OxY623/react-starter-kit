// ============================================================
// src/modules/auth/user/UserPage.jsx — Dashboard (главная страница)
// Показывает информацию о пользователе и список бронирований
// ============================================================

import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { onLoadBookingList } from '../../../actions/bookingActions';
import PageLoader from '../../common/PageLoader';

const UserPage = () => {
  const dispatch = useDispatch();

  // Данные из Redux
  const { user, bookingList, loading, error } = useSelector((state) => state.user);

  // Загружаем список бронирований при монтировании
  useEffect(() => {
    dispatch(onLoadBookingList());
  }, [dispatch]);

  // Состояние загрузки
  if (loading) {
    return (
      <div className="page-loader">
        <PageLoader />
      </div>
    );
  }

  // Состояние ошибки
  if (error) {
    return (
      <div style={styles.container}>
        <div style={styles.errorCard}>
          <h2 style={{ color: '#d32f2f', margin: '0 0 8px' }}>Ошибка</h2>
          <p style={{ margin: 0 }}>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Панель управления</h1>

      {/* Информация о пользователе */}
      <div style={styles.card}>
        <h2 style={styles.cardTitle}>Профиль</h2>
        {user ? (
          <div style={styles.userInfo}>
            <p>
              <strong>Имя:</strong> {user.name || '—'}
            </p>
            <p>
              <strong>Email:</strong> {user.email || '—'}
            </p>
            <p>
              <strong>Роль:</strong> {user.role || '—'}
            </p>
          </div>
        ) : (
          <p style={{ color: '#999' }}>Загрузка данных...</p>
        )}
      </div>

      {/* Список бронирований */}
      <div style={styles.card}>
        <h2 style={styles.cardTitle}>Бронирования ({bookingList.length})</h2>
        {bookingList.length === 0 ? (
          <p style={{ color: '#999' }}>Бронирований пока нет</p>
        ) : (
          <div style={styles.bookingList}>
            {bookingList.map((booking) => (
              <div key={booking.id || booking._id} style={styles.bookingItem}>
                <div style={styles.bookingHeader}>
                  <span style={styles.bookingId}>#{booking.id || booking._id}</span>
                  <span style={styles.bookingStatus(booking.status)}>{booking.status}</span>
                </div>
                <p style={{ margin: '8px 0', color: '#555' }}>{booking.title || 'Без названия'}</p>
                <div style={styles.bookingMeta}>
                  {booking.date && <span>📅 {booking.date}</span>}
                  {booking.amount && <span>💰 {booking.amount}</span>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: 800,
    margin: '0 auto',
    padding: 24,
  },
  title: {
    margin: '0 0 24px',
    fontSize: 28,
    color: '#333',
  },
  card: {
    background: '#fff',
    borderRadius: 8,
    padding: 20,
    marginBottom: 16,
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
  },
  cardTitle: {
    margin: '0 0 16px',
    fontSize: 18,
    color: '#333',
  },
  userInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  errorCard: {
    background: '#ffebee',
    padding: 20,
    borderRadius: 8,
    textAlign: 'center',
  },
  bookingList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
  },
  bookingItem: {
    padding: 16,
    background: '#f9f9f9',
    borderRadius: 6,
    border: '1px solid #eee',
  },
  bookingHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  bookingId: {
    fontWeight: 600,
    color: '#333',
  },
  bookingStatus: (status) => ({
    padding: '2px 10px',
    borderRadius: 12,
    fontSize: 12,
    fontWeight: 600,
    background:
      status === 'confirmed'
        ? '#e8f5e9'
        : status === 'pending'
          ? '#fff3e0'
          : status === 'cancelled'
            ? '#ffebee'
            : '#f5f5f5',
    color:
      status === 'confirmed'
        ? '#2e7d32'
        : status === 'pending'
          ? '#e65100'
          : status === 'cancelled'
            ? '#c62828'
            : '#666',
  }),
  bookingMeta: {
    display: 'flex',
    gap: 16,
    fontSize: 13,
    color: '#888',
    marginTop: 8,
  },
};

export default UserPage;
