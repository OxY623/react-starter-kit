import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';

// API
import { APP_TOKEN } from '../../../api/Constants';
// Components
import LoginForm from './components/LoginForm';
import WelcomeMessage from './components/WelcomeMessage';

const Container = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #607d8b;
`;

const LoginPage = () => {
  const navigate = useNavigate();
  const [state, setState] = useState({
    form: {
      username: '',
      password: '',
    },
    isLoading: false,
    isSnackbarOpen: false,
    snackbarMessage: '',
  });

  // Controlled inputs keep form values in React state and make validation easy.
  const onHandleChangeForm = event => {
    const { name, value } = event.target;
    setState(current => ({
      ...current,
      form: { ...current.form, [name]: value },
    }));
  };

  const onHandleSubmitForm = async event => {
    event.preventDefault();
    if (Object.values(state.form).some(item => item === '')) {
      setState(current => ({
        ...current,
        isSnackbarOpen: true,
        snackbarMessage: 'Please enter both username and password.',
      }));
      return;
    }
    setState(current => ({ ...current, isLoading: true }));
    APP_TOKEN.set({ token: 'demo', refreshToken: 'demo' });
    navigate('/auth');
  };

  const { form, isLoading, isSnackbarOpen, snackbarMessage } = state;
  return (
    <Container>
      <WelcomeMessage />
      <LoginForm
        value={form}
        isLoading={isLoading}
        onChange={onHandleChangeForm}
        onSubmit={onHandleSubmitForm}
      />
      {isSnackbarOpen && (
        <div className="snackbar" role="alert">
          {snackbarMessage}
        </div>
      )}
    </Container>
  );
};

export default LoginPage;
