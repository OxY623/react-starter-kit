import React from 'react';
import PropTypes from 'prop-types';

const LoginForm = ({ value, isLoading, onChange, onSubmit }) => {
  const isFormEnabled = Object.values(value).every(item => item !== '');
  return (
    <form className="login-form" onSubmit={onSubmit}>
      <label htmlFor="username">Username</label>
      <input
        id="username"
        value={value.username}
        name="username"
        onChange={onChange}
        autoFocus
        autoComplete="off"
      />
      <label htmlFor="password">Password</label>
      <input
        id="password"
        value={value.password}
        name="password"
        onChange={onChange}
        type="password"
      />
      <button
        className="login-button"
        disabled={!isFormEnabled}
        type="submit"
      >
        {isLoading ? 'Signing in...' : 'Login'}
      </button>
    </form>
  );
};

LoginForm.propTypes = {
  value: PropTypes.object,
  isLoading: PropTypes.bool,
  onChange: PropTypes.func,
  onSubmit: PropTypes.func,
};

export default LoginForm;
