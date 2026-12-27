// ============================================================
// src/modules/auth/layout/MainLayout.jsx — макет авторизованной части
// Содержит хедер с логотипом, навигацией и кнопкой выхода
// ============================================================

import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import useAuth from '../../../hooks/useAuth';

// Навигационные пункты
const NAV_ITEMS = [
  { path: '/auth', label: 'Главная' },
  { path: '/auth/user', label: 'Профиль' },
];

const MainLayout = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Обработчик выхода
  const handleLogout = () => {
    logout();
  };

  return (
    <div className="auth-layout">
      {/* Хедер */}
      <header style={styles.header}>
        <div style={styles.headerInner}>
          <Link to="/auth" style={styles.logo}>
            React App
          </Link>

          {/* Навигация */}
          <nav style={styles.nav}>
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                style={{
                  ...styles.navLink,
                  ...(location.pathname === item.path ? styles.navLinkActive : {}),
                }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Кнопка выхода */}
          <button onClick={handleLogout} style={styles.logoutButton}>
            Выйти
          </button>
        </div>
      </header>

      {/* Контент */}
      <main className="auth-content">{/* Routes рендерятся здесь */}</main>
    </div>
  );
};

const styles = {
  header: {
    background: '#607d8b',
    color: '#fff',
    padding: '0 24px',
  },
  headerInner: {
    maxWidth: 1200,
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    height: 60,
    gap: 24,
  },
  logo: {
    color: '#fff',
    textDecoration: 'none',
    fontSize: 20,
    fontWeight: 700,
  },
  nav: {
    display: 'flex',
    gap: 8,
  },
  navLink: {
    color: 'rgba(255,255,255,0.7)',
    textDecoration: 'none',
    padding: '8px 16px',
    borderRadius: 4,
    transition: 'all 0.2s',
  },
  navLinkActive: {
    color: '#fff',
    background: 'rgba(255,255,255,0.15)',
  },
  logoutButton: {
    marginLeft: 'auto',
    background: 'rgba(255,255,255,0.15)',
    border: '1px solid rgba(255,255,255,0.3)',
    color: '#fff',
    padding: '8px 20px',
    borderRadius: 4,
    cursor: 'pointer',
    fontSize: 14,
  },
};

export default MainLayout;
