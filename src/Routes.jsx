// ============================================================
// src/Routes.jsx — верхнеуровневые маршруты
// / → редирект на /login
// /login → страница логина (если не авторизован)
// /auth/* → авторизованная часть (protected)
// * → 404
// ============================================================

import React, { lazy, Suspense } from 'react';
import { Routes as RouterRoutes, Route, Navigate } from 'react-router-dom';

// Helpers
import { APP_TOKEN } from './api/Constants';

// Utils
import PageLoader from './modules/common/PageLoader';

// Страницы
const AuthLayout = lazy(() => import('./modules/auth/layout/MainLayout'));
const LoginPage = lazy(() => import('./modules/public/login/LoginPage'));
const NoMatchPage = lazy(() => import('./modules/not-found/NoMatchPage'));

// ProtectedRoute — обёртка для авторизованных маршрутов
// Если пользователь не авторизован — редиректит на /login
const ProtectedRoute = ({ children }) => {
  if (!APP_TOKEN.notEmpty) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const AppRoutes = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <RouterRoutes>
        {/* Редирект с корня на логин */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Логин — доступен только неавторизованным */}
        <Route
          path="/login"
          element={APP_TOKEN.notEmpty ? <Navigate to="/auth" replace /> : <LoginPage />}
        />

        {/* Авторизованная часть — protected */}
        <Route
          path="/auth/*"
          element={
            <ProtectedRoute>
              <AuthLayout />
            </ProtectedRoute>
          }
        />

        {/* 404 — страница не найдена */}
        <Route path="*" element={<NoMatchPage />} />
      </RouterRoutes>
    </Suspense>
  );
};

export default AppRoutes;
