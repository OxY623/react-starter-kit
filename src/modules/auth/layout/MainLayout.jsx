import React from 'react';
import Routes from './Routes';

const MainLayout = () => {
  return (
    <div className="auth-layout">
      <main className="auth-content">
        <Routes />
      </main>
    </div>
  );
};
export default MainLayout;
