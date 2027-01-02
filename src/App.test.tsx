import '@testing-library/jest-dom/vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, test } from 'vitest';
import { App } from './App';

afterEach(cleanup);

test('asks who got the money as the main heading', () => {
  render(<App />);

  expect(
    screen.getByRole('heading', {
      level: 1,
      name: 'You paid $40 for dinner delivery. Who got the money?'
    })
  ).toBeInTheDocument();
});

test('shows who gets each part of a $40 order', () => {
  render(<App />);

  const rows = screen.getAllByRole('listitem').map((row) => row.textContent);

  expect(rows).toEqual([
    'Restaurant gets the rest $23.37',
    'Driver flat delivery pay $6.00',
    'Delivery app 20% of the food $6.21',
    'Sales tax 8%, included $2.96',
    'Card fee 2.9% + 30¢ $1.46'
  ]);
});

test('moving the slider changes the price and the split', () => {
  render(<App />);

  fireEvent.change(screen.getByRole('slider', { name: 'Order total' }), {
    target: { value: '37' }
  });

  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('$37');
  expect(screen.getAllByRole('listitem')[0]).toHaveTextContent('$21.24');
});

test('cancelling twice still gives one refund', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'Cancel the order' }));
  expect(screen.getByRole('status')).toHaveTextContent(
    "You got all $40.00 back. The card fee isn't returned, so the app loses $1.46."
  );

  fireEvent.click(screen.getByRole('button', { name: 'Tap cancel again' }));
  expect(screen.getByRole('status')).toHaveTextContent(
    'You tapped cancel 2 times and still got one refund of $40.00.'
  );
});

test('moving the slider after cancelling starts a new order', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'Cancel the order' }));
  fireEvent.change(screen.getByRole('slider', { name: 'Order total' }), {
    target: { value: '60' }
  });
  expect(screen.getByRole('status')).toHaveTextContent(
    'Adds up to exactly $60.00.'
  );

  fireEvent.click(screen.getByRole('button', { name: 'Cancel the order' }));
  expect(screen.getByRole('status')).toHaveTextContent(
    'You got all $60.00 back.'
  );
});

test('ordering again starts over at the same price', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'Cancel the order' }));
  fireEvent.click(screen.getByRole('button', { name: 'Order again' }));
  expect(screen.getByRole('status')).toHaveTextContent(
    'Adds up to exactly $40.00.'
  );

  expect(screen.queryByRole('button', { name: 'Order again' })).toBeNull();
  expect(
    screen.getByRole('button', { name: 'Cancel the order' })
  ).toHaveFocus();
});

test('shows who gave their part back after cancelling', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'Cancel the order' }));

  const rows = screen.getAllByRole('listitem').map((row) => row.textContent);

  expect(rows).toEqual([
    'Restaurant gave it back $0.00',
    'Driver gave it back $0.00',
    'Delivery app covers the card fee -$1.46',
    'Sales tax gave it back $0.00',
    'Card fee is not returned $1.46'
  ]);
});

test('opens on "Split every cent" and switches topics', () => {
  render(<App />);

  expect(
    screen.getByRole('button', { name: 'Split every cent', pressed: true })
  ).toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Refund only once' }));
  expect(
    screen.getByRole('button', { name: 'Refund only once', pressed: true })
  ).toBeInTheDocument();
  expect(
    screen.getByRole('button', { name: 'Split every cent', pressed: false })
  ).toBeInTheDocument();

  expect(screen.getByText(/This is called idempotency/)).toBeInTheDocument();
});

test('shows the code for what you just did', () => {
  render(<App />);
  const code = screen.getByRole('region', { name: 'Code' });

  fireEvent.click(screen.getByRole('button', { name: 'Cancel the order' }));
  expect(code).toHaveTextContent('export const post');

  fireEvent.click(screen.getByRole('button', { name: 'Tap cancel again' }));
  expect(code).toHaveTextContent('export const refund');

  fireEvent.change(screen.getByRole('slider', { name: 'Order total' }), {
    target: { value: '50' }
  });
  expect(code).toHaveTextContent('export const split');

  expect(code).not.toHaveTextContent('#region');
});
