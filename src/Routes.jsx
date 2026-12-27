import React, { lazy, Suspense } from 'react';
import { Routes as RouterRoutes, Route, Navigate } from 'react-router-dom';

// Helpers
import { APP_TOKEN } from './api/Constants';
// Utils
import PageLoader from './modules/common/PageLoader';

// Routes
const AuthLayout = lazy(() => import('./modules/auth/layout/MainLayout'));
const LoginPage = lazy(() => import('./modules/public/login/LoginPage'));
const NoMatchPage = lazy(() => import('./modules/not-found/NoMatchPage'));

const Routes = () => {
  return (
    <Suspense fallback={<PageLoader />}>
      <RouterRoutes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route
          path="/login"
          element={
            APP_TOKEN.notEmpty ? <Navigate to="/auth" replace /> : <LoginPage />
          }
        />
        <Route
          path="/auth/*"
          element={<AuthLayout />}
        />
        <Route path="*" element={<NoMatchPage />} />
      </RouterRoutes>
    </Suspense>
  );
};

export default Routes;
