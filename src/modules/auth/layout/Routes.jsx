import React, { lazy } from 'react';
import { Routes as RouterRoutes, Route } from 'react-router-dom';

/* Auth Pages Starts Here */
const UserPage = lazy(() => import('../user/UserPage'));

/* Auth Pages Ends Here */

const Routes = () => (
  <RouterRoutes>
    <Route index element={<UserPage />} />
    <Route path="user" element={<UserPage />} />
  </RouterRoutes>
);

export default Routes;
