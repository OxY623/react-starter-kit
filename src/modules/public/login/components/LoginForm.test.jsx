import React, { useState } from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginForm from './LoginForm';

describe('LoginPage LoginForm', () => {
  it('renders fields and allows typing', async () => {
    const user = userEvent.setup();
    const ControlledLoginForm = () => {
      const [value, setValue] = useState({ username: '', password: '' });
      return (
        <LoginForm
          value={value}
          isLoading={false}
          onChange={event =>
            setValue(current => ({
              ...current,
              [event.target.name]: event.target.value,
            }))
          }
          onSubmit={event => event.preventDefault()}
        />
      );
    };
    render(
      <ControlledLoginForm />,
    );

    await user.type(screen.getByLabelText('Username'), 'test');
    expect(screen.getByLabelText('Username')).toHaveValue('test');
    expect(screen.getByRole('button', { name: 'Login' })).toBeDisabled();
  });
});
