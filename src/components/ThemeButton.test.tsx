import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import { ThemeButton } from './ThemeButton';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  localStorage.clear();
  document.documentElement.style.colorScheme = '';
});

test('starts dark on the first visit', () => {
  render(<ThemeButton />);

  expect(
    screen.getByRole('button', { name: 'Light mode' })
  ).toBeInTheDocument();
});

test('switches the theme and saves the choice', () => {
  render(<ThemeButton />);
  fireEvent.click(screen.getByRole('button', { name: 'Light mode' }));

  expect(document.documentElement.style.colorScheme).toBe('light');
  expect(localStorage.getItem('theme')).toBe('light');
});

test('still switches when storage is blocked', () => {
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new Error('Storage is blocked');
  });
  render(<ThemeButton />);
  fireEvent.click(screen.getByRole('button', { name: 'Light mode' }));

  expect(document.documentElement.style.colorScheme).toBe('light');
  expect(screen.getByRole('button', { name: 'Dark mode' })).toBeInTheDocument();
});
