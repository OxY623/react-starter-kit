// ============================================================
// src/modules/public/login/LoginPage.jsx — страница входа
// Форма логина + отображение ошибок через snackbar
// ============================================================

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';

// Hooks
import useAuth from '../../../hooks/useAuth';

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
  const { login } = useAuth();

  const [state, setState] = useState({
    form: {
      username: '',
      password: '',
    },
    isLoading: false,
    isSnackbarOpen: false,
    snackbarMessage: '',
  });

  // Controlled inputs — обновляют состояние при вводе
  const onHandleChangeForm = (event) => {
    const { name, value } = event.target;
    setState((current) => ({
      ...current,
      form: { ...current.form, [name]: value },
    }));
  };

  // Отправка формы — вызывает реальный API
  const onHandleSubmitForm = async (event) => {
    event.preventDefault();

    // Валидация: оба поля должны быть заполнены
    if (Object.values(state.form).some((item) => item === '')) {
      setState((current) => ({
        ...current,
        isSnackbarOpen: true,
        snackbarMessage: 'Введите логин и пароль.',
      }));
      return;
    }

    setState((current) => ({ ...current, isLoading: true }));

    try {
      // Вызываем реальный API-запрос
      await login(state.form);
    } catch (error) {
      // Показываем ошибку
      setState((current) => ({
        ...current,
        isLoading: false,
        isSnackbarOpen: true,
        snackbarMessage: error.response?.data?.message || 'Неверный логин или пароль',
      }));
    }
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
