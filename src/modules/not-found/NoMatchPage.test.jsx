import React from 'react';
import { describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { render, screen } from '@testing-library/react';
import NoMatchPage from './NoMatchPage';

describe('NoMatchPage', () => {
  it('shows a 404 page and a back link', () => {
    render(
      <MemoryRouter>
        <NoMatchPage />
      </MemoryRouter>,
    );
    expect(screen.getByRole('heading', { name: '404' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Go Back' })).toHaveAttribute('href', '/');
  });
});
